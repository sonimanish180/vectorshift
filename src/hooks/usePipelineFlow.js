import { useCallback, useMemo, useRef, useState } from 'react';
import { shallow } from 'zustand/shallow';
import { BaseNode } from '../nodes/BaseNode';
import nodeConfigs from '../services/nodeConfigs.json';
import { useStore } from '../store';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    getNodeID: state.getNodeID,
    addNode: state.addNode,
    onNodesChange: state.onNodesChange,
    onEdgesChange: state.onEdgesChange,
    onConnect: state.onConnect,
    updateNodeField: state.updateNodeField,
});

export const usePipelineFlow = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
        nodes,
        edges,
        getNodeID,
        addNode,
        onNodesChange,
        onEdgesChange,
        onConnect,
        updateNodeField,
    } = useStore(selector, shallow);

    const getInitNodeData = useCallback(
        (nodeID, type) => ({
            id: nodeID,
            nodeType: `${type}`,
            onChange: (fieldName, fieldValue) => updateNodeField(nodeID, fieldName, fieldValue),
        }),
        [updateNodeField]
    );

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            if (event?.dataTransfer?.getData('application/reactflow')) {
                const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
                const type = appData?.nodeType;

                if (typeof type === 'undefined' || !type) {
                    return;
                }

                const position = reactFlowInstance.project({
                    x: event.clientX - reactFlowBounds.left,
                    y: event.clientY - reactFlowBounds.top,
                });

                const nodeID = getNodeID(type);
                const newNode = {
                    id: nodeID,
                    type,
                    position,
                    data: getInitNodeData(nodeID, type),
                };

                addNode(newNode);
            }
        },
        [reactFlowInstance, addNode, getInitNodeData, getNodeID]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const nodeTypes = useMemo(() => {
        return Object.keys(nodeConfigs).reduce((acc, type) => {
            acc[type] = BaseNode;
            return acc;
        }, {});
    }, []);

    return {
        reactFlowWrapper,
        reactFlowInstance,
        setReactFlowInstance,
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        onDrop,
        onDragOver,
        nodeTypes,
        proOptions,
        gridSize,
    };
};
