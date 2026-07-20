import { useMemo } from 'react';
import { getInitialFieldValues, getNodeConfig, parseVariables } from '../services/nodeConfigService';

export const useNodeConfig = (type, data) => {
    const config = useMemo(() => getNodeConfig(type), [type]);

    const initialValues = useMemo(() => getInitialFieldValues(config, data), [config, data]);

    const dynamicSpec = config.dynamicHandles;
    const dynamicVariables = useMemo(() => {
        if (!dynamicSpec) return [];

        const field = (config.fields || []).find((f) => f.key === dynamicSpec.sourceField);
        const value = data?.[dynamicSpec.sourceField] ?? field?.default ?? '';
        return parseVariables(value);
    }, [config, data, dynamicSpec]);

    return {
        config,
        initialValues,
        dynamicSpec,
        dynamicVariables,
    };
};
