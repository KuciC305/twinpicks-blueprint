import { StellioTemplate } from 'src/interfaces';
import { getEnumProp, getRelationshipProp, getSimpleTextProp } from '../../utils/blueprintHelpers';

const entityType = 'DeliveryPoint';

export const DeliveryPointTemplate: StellioTemplate = {
    id: `urn:ngsi-ld:${entityType}:Template`,
    type: 'Template',
    name: {
        ...getSimpleTextProp({ title: 'Nom du point de livraison', friendlyAttributeName: 'Nom' }),
    },
    deliveryPointNumber: {
        ...getSimpleTextProp({ title: 'Identifiant du point de livraison' }),
    },
    fluidType: {
        ...getEnumProp({
            title: 'Type de fluide',
            enum: ['electricity', 'gas', 'water', 'districtHeating', 'districtCooling', 'heatingOil'],
        }),
    },
    // Same link as building-management: the dashboard still reads the former isObserving
    controlledAsset: {
        ...getRelationshipProp({
            formLabel: 'Actif contrôlé',
            targetTemplateObjectId: 'urn:ngsi-ld:Building:Template',
            listOfAllowedRelationships: ['urn:ngsi-ld:Building:Template', 'urn:ngsi-ld:Site:Template'],
        }),
    },
    jsonSchema: {
        type: 'Property',
        value: {
            schemaType: entityType,
            title: 'Point de livraison',
            required: ['name', 'deliveryPointNumber', 'fluidType', 'controlledAsset'],
            description: 'Compteur rattaché à un bâtiment ou à un site, source des consommations déclarées.',
            minimum: 0,
            identifier: 'deliveryPointNumber',
        },
    },
};
