import nodeConfigs from './nodeConfigs.json';

export const getNodeConfig = (type) => nodeConfigs[type] || nodeConfigs.customInput;

export const getNodeConfigEntries = () => Object.entries(nodeConfigs);

export const getNodeTypeNames = () => Object.keys(nodeConfigs);

export const createNodeTypeRegistry = (component) =>
  getNodeTypeNames().reduce((acc, type) => {
    acc[type] = component;
    return acc;
  }, {});

export const parseVariables = (text = '') => {
  const re = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;
  const found = new Set();
  let match;

  while ((match = re.exec(String(text))) !== null) {
    found.add(match[1]);
  }

  return [...found];
};

export const getInitialFieldValues = (config, data) => {
  const values = {};

  (config.fields || []).forEach((field) => {
    values[field.key] = data?.[field.key] || field.default || '';
  });

  return values;
};

export const getNodeFieldValue = (field, data, initialValues) =>
  data?.[field.key] ?? initialValues[field.key] ?? '';
