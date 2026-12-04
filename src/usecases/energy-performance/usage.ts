import { StellioTemplate } from 'src/interfaces';
import { getSimpleTextProp } from '../../utils/blueprintHelpers';

const entityType = 'Usage';

export const UsageTemplate: StellioTemplate = {
    id: `urn:ngsi-ld:${entityType}:Template`,
    type: 'Template',
    name: {
        ...getSimpleTextProp({ title: "Nom de l'usage", friendlyAttributeName: 'Nom' }),
    },
    // One usage nomenclature per tenant (data model D44), as in utility-management and building-management
    code: {
        ...getSimpleTextProp({ title: "Code de l'usage (optionnel)" }),
    },
    nomenclatureSource: {
        ...getSimpleTextProp({ title: 'Source de nomenclature (optionnel, ex. M57, OPERAT)' }),
    },
    jsonSchema: {
        type: 'Property',
        value: {
            schemaType: entityType,
            title: 'Usage',
            required: ['name'],
            description: "Usage d'un bâtiment, issu d'une nomenclature de référence.",
            minimum: 0,
        },
    },
};
