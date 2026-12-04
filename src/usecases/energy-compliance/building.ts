import { StellioTemplate } from 'src/interfaces';
import {
    getGeoPropertyProp,
    getJsonPropertyProp,
    getMultiRelationshipProp,
    getRelationshipProp,
    getSimpleTextProp,
} from '../../utils/blueprintHelpers';

const entityType = 'Building';

export const BuildingTemplate: StellioTemplate = {
    id: `urn:ngsi-ld:${entityType}:Template`,
    type: 'Template',
    name: {
        ...getSimpleTextProp({ title: 'Nom du bâtiment', friendlyAttributeName: 'Nom' }),
    },
    description: {
        ...getSimpleTextProp({ title: 'Description du bâtiment' }),
    },
    isPartOf: {
        ...getRelationshipProp({
            formLabel: 'Appartient au site',
            targetTemplateObjectId: 'urn:ngsi-ld:Site:Template',
        }),
    },
    location: {
        ...getGeoPropertyProp({
            formLabel: 'Sélectionner le bâtiment sur la carte',
            geometryType: 'Polygon',
        }),
    },
    rnb: {
        ...getJsonPropertyProp({ formLabel: 'Référentiel national des bâtiments', canSelfInit: true }),
    },
    /**
     * Stations météo du bâtiment, comme dans building-management (modèle de données D42) : la station OPERAT est celle
     * qui a un operatStationCode (colonne Station_meteo_efa du fichier EFA)
     */
    hasWeatherInformation: {
        ...getMultiRelationshipProp({
            formLabel: 'Stations météo (dont la station OPERAT)',
            formLabelPerItem: 'Choisir une station météo',
            listOfAllowedRelationships: ['urn:ngsi-ld:WeatherInformation:Template'],
        }),
    },
    jsonSchema: {
        type: 'Property',
        value: {
            schemaType: entityType,
            title: 'Bâtiment',
            required: ['name', 'location', 'isPartOf'],
            minimum: 1,
            description:
                'Bâtiment du parc, localisé et rattaché au RNB (son DPE est recherché dans la BDNB à partir de son identifiant RNB).',
        },
    },
};
