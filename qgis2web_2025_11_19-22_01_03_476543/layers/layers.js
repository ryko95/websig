var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_CIV_Limite_Region_TUSKY_region_1 = new ol.format.GeoJSON();
var features_CIV_Limite_Region_TUSKY_region_1 = format_CIV_Limite_Region_TUSKY_region_1.readFeatures(json_CIV_Limite_Region_TUSKY_region_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CIV_Limite_Region_TUSKY_region_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CIV_Limite_Region_TUSKY_region_1.addFeatures(features_CIV_Limite_Region_TUSKY_region_1);
var lyr_CIV_Limite_Region_TUSKY_region_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CIV_Limite_Region_TUSKY_region_1, 
                style: style_CIV_Limite_Region_TUSKY_region_1,
                popuplayertitle: 'CIV_Limite_Region_TUSKY_region',
                interactive: true,
                title: '<img src="styles/legend/CIV_Limite_Region_TUSKY_region_1.png" /> CIV_Limite_Region_TUSKY_region'
            });
var format_Districtyakro_2 = new ol.format.GeoJSON();
var features_Districtyakro_2 = format_Districtyakro_2.readFeatures(json_Districtyakro_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Districtyakro_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Districtyakro_2.addFeatures(features_Districtyakro_2);
var lyr_Districtyakro_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Districtyakro_2, 
                style: style_Districtyakro_2,
                popuplayertitle: 'District yakro',
                interactive: true,
                title: '<img src="styles/legend/Districtyakro_2.png" /> District yakro'
            });
var format_batisyakro_3 = new ol.format.GeoJSON();
var features_batisyakro_3 = format_batisyakro_3.readFeatures(json_batisyakro_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batisyakro_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batisyakro_3.addFeatures(features_batisyakro_3);
var lyr_batisyakro_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batisyakro_3, 
                style: style_batisyakro_3,
                popuplayertitle: 'batis yakro',
                interactive: true,
                title: '<img src="styles/legend/batisyakro_3.png" /> batis yakro'
            });
var format_localitesyakro_4 = new ol.format.GeoJSON();
var features_localitesyakro_4 = format_localitesyakro_4.readFeatures(json_localitesyakro_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_localitesyakro_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_localitesyakro_4.addFeatures(features_localitesyakro_4);
var lyr_localitesyakro_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_localitesyakro_4, 
                style: style_localitesyakro_4,
                popuplayertitle: 'localites yakro',
                interactive: true,
                title: '<img src="styles/legend/localitesyakro_4.png" /> localites yakro'
            });
var format_lieuxdeculteyakro_5 = new ol.format.GeoJSON();
var features_lieuxdeculteyakro_5 = format_lieuxdeculteyakro_5.readFeatures(json_lieuxdeculteyakro_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lieuxdeculteyakro_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lieuxdeculteyakro_5.addFeatures(features_lieuxdeculteyakro_5);
var lyr_lieuxdeculteyakro_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lieuxdeculteyakro_5, 
                style: style_lieuxdeculteyakro_5,
                popuplayertitle: 'lieux de culte yakro',
                interactive: true,
                title: '<img src="styles/legend/lieuxdeculteyakro_5.png" /> lieux de culte yakro'
            });
var format_routesyakro_6 = new ol.format.GeoJSON();
var features_routesyakro_6 = format_routesyakro_6.readFeatures(json_routesyakro_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_routesyakro_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_routesyakro_6.addFeatures(features_routesyakro_6);
var lyr_routesyakro_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_routesyakro_6, 
                style: style_routesyakro_6,
                popuplayertitle: 'routes yakro',
                interactive: true,
                title: '<img src="styles/legend/routesyakro_6.png" /> routes yakro'
            });
var format_lieuxdeculteyakro_7 = new ol.format.GeoJSON();
var features_lieuxdeculteyakro_7 = format_lieuxdeculteyakro_7.readFeatures(json_lieuxdeculteyakro_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lieuxdeculteyakro_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lieuxdeculteyakro_7.addFeatures(features_lieuxdeculteyakro_7);
var lyr_lieuxdeculteyakro_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lieuxdeculteyakro_7, 
                style: style_lieuxdeculteyakro_7,
                popuplayertitle: 'lieux de culte yakro',
                interactive: true,
                title: '<img src="styles/legend/lieuxdeculteyakro_7.png" /> lieux de culte yakro'
            });
var format_mosquee_8 = new ol.format.GeoJSON();
var features_mosquee_8 = format_mosquee_8.readFeatures(json_mosquee_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mosquee_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mosquee_8.addFeatures(features_mosquee_8);
var lyr_mosquee_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mosquee_8, 
                style: style_mosquee_8,
                popuplayertitle: 'mosquee',
                interactive: true,
                title: '<img src="styles/legend/mosquee_8.png" /> mosquee'
            });
var format_eglises_9 = new ol.format.GeoJSON();
var features_eglises_9 = format_eglises_9.readFeatures(json_eglises_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_eglises_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_eglises_9.addFeatures(features_eglises_9);
var lyr_eglises_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_eglises_9, 
                style: style_eglises_9,
                popuplayertitle: 'eglises',
                interactive: true,
                title: '<img src="styles/legend/eglises_9.png" /> eglises'
            });

lyr_OSMStandard_0.setVisible(true);lyr_CIV_Limite_Region_TUSKY_region_1.setVisible(true);lyr_Districtyakro_2.setVisible(true);lyr_batisyakro_3.setVisible(true);lyr_localitesyakro_4.setVisible(true);lyr_lieuxdeculteyakro_5.setVisible(true);lyr_routesyakro_6.setVisible(true);lyr_lieuxdeculteyakro_7.setVisible(true);lyr_mosquee_8.setVisible(true);lyr_eglises_9.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_CIV_Limite_Region_TUSKY_region_1,lyr_Districtyakro_2,lyr_batisyakro_3,lyr_localitesyakro_4,lyr_lieuxdeculteyakro_5,lyr_routesyakro_6,lyr_lieuxdeculteyakro_7,lyr_mosquee_8,lyr_eglises_9];
lyr_CIV_Limite_Region_TUSKY_region_1.set('fieldAliases', {'LAYER': 'LAYER', 'DISTRICT': 'DISTRICT', 'CL_DISTRIC': 'CL_DISTRIC', 'CL_REGION_': 'CL_REGION_', 'REGION2010': 'REGION2010', 'PCODE1': 'PCODE1', 'ZONE_HUM': 'ZONE_HUM', 'PAYS': 'PAYS', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'REG_2012': 'REG_2012', 'PCODE2': 'PCODE2', 'LENGTH': 'LENGTH', 'SHAPE_AREA': 'SHAPE_AREA', 'xlabel': 'xlabel', 'ylabel': 'ylabel', 'xylabel': 'xylabel', 'pop': 'pop', 'Typemenage': 'Typemenage', 'Ethnie': 'Ethnie', });
lyr_Districtyakro_2.set('fieldAliases', {'LAYER': 'LAYER', 'DISTRICT': 'DISTRICT', 'CL_DISTRIC': 'CL_DISTRIC', 'CL_REGION_': 'CL_REGION_', 'REGION2010': 'REGION2010', 'PCODE1': 'PCODE1', 'ZONE_HUM': 'ZONE_HUM', 'PAYS': 'PAYS', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'REG_2012': 'REG_2012', 'PCODE2': 'PCODE2', 'LENGTH': 'LENGTH', 'SHAPE_AREA': 'SHAPE_AREA', 'xlabel': 'xlabel', 'ylabel': 'ylabel', 'xylabel': 'xylabel', 'pop': 'pop', 'Typemenage': 'Typemenage', 'Ethnie': 'Ethnie', });
lyr_batisyakro_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_localitesyakro_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_lieuxdeculteyakro_5.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_routesyakro_6.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_lieuxdeculteyakro_7.set('fieldAliases', {'id': 'id', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_mosquee_8.set('fieldAliases', {'_uid_': '_uid_', 'id': 'id', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_eglises_9.set('fieldAliases', {'_uid_': '_uid_', 'id': 'id', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_CIV_Limite_Region_TUSKY_region_1.set('fieldImages', {'LAYER': 'TextEdit', 'DISTRICT': 'TextEdit', 'CL_DISTRIC': 'TextEdit', 'CL_REGION_': 'TextEdit', 'REGION2010': 'TextEdit', 'PCODE1': 'TextEdit', 'ZONE_HUM': 'TextEdit', 'PAYS': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'REG_2012': 'TextEdit', 'PCODE2': 'TextEdit', 'LENGTH': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'xlabel': 'TextEdit', 'ylabel': 'TextEdit', 'xylabel': 'TextEdit', 'pop': 'TextEdit', 'Typemenage': 'TextEdit', 'Ethnie': 'TextEdit', });
lyr_Districtyakro_2.set('fieldImages', {'LAYER': 'TextEdit', 'DISTRICT': 'TextEdit', 'CL_DISTRIC': 'TextEdit', 'CL_REGION_': 'TextEdit', 'REGION2010': 'TextEdit', 'PCODE1': 'TextEdit', 'ZONE_HUM': 'TextEdit', 'PAYS': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'REG_2012': 'TextEdit', 'PCODE2': 'TextEdit', 'LENGTH': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'xlabel': 'TextEdit', 'ylabel': 'TextEdit', 'xylabel': 'TextEdit', 'pop': 'TextEdit', 'Typemenage': 'TextEdit', 'Ethnie': 'TextEdit', });
lyr_batisyakro_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_localitesyakro_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', });
lyr_lieuxdeculteyakro_5.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_routesyakro_6.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'ref': '', 'oneway': '', 'maxspeed': '', 'layer': '', 'bridge': '', 'tunnel': '', });
lyr_lieuxdeculteyakro_7.set('fieldImages', {'id': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_mosquee_8.set('fieldImages', {'_uid_': 'TextEdit', 'id': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_eglises_9.set('fieldImages', {'_uid_': 'TextEdit', 'id': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_CIV_Limite_Region_TUSKY_region_1.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'DISTRICT': 'inline label - visible with data', 'CL_DISTRIC': 'inline label - visible with data', 'CL_REGION_': 'inline label - visible with data', 'REGION2010': 'inline label - visible with data', 'PCODE1': 'inline label - visible with data', 'ZONE_HUM': 'inline label - visible with data', 'PAYS': 'inline label - visible with data', 'DATE_CREAT': 'inline label - visible with data', 'DATE_MAJ': 'inline label - visible with data', 'REG_2012': 'inline label - visible with data', 'PCODE2': 'inline label - visible with data', 'LENGTH': 'inline label - visible with data', 'SHAPE_AREA': 'inline label - visible with data', 'xlabel': 'inline label - visible with data', 'ylabel': 'inline label - visible with data', 'xylabel': 'inline label - visible with data', 'pop': 'inline label - visible with data', 'Typemenage': 'inline label - visible with data', 'Ethnie': 'inline label - visible with data', });
lyr_Districtyakro_2.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'DISTRICT': 'inline label - visible with data', 'CL_DISTRIC': 'inline label - visible with data', 'CL_REGION_': 'inline label - visible with data', 'REGION2010': 'inline label - visible with data', 'PCODE1': 'inline label - visible with data', 'ZONE_HUM': 'inline label - visible with data', 'PAYS': 'inline label - visible with data', 'DATE_CREAT': 'inline label - visible with data', 'DATE_MAJ': 'inline label - visible with data', 'REG_2012': 'inline label - visible with data', 'PCODE2': 'inline label - visible with data', 'LENGTH': 'inline label - visible with data', 'SHAPE_AREA': 'inline label - visible with data', 'xlabel': 'inline label - visible with data', 'ylabel': 'inline label - visible with data', 'xylabel': 'inline label - visible with data', 'pop': 'inline label - visible with data', 'Typemenage': 'inline label - visible with data', 'Ethnie': 'inline label - visible with data', });
lyr_batisyakro_3.set('fieldLabels', {'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', 'type': 'inline label - visible with data', });
lyr_localitesyakro_4.set('fieldLabels', {'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'population': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_lieuxdeculteyakro_5.set('fieldLabels', {'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_routesyakro_6.set('fieldLabels', {'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', 'ref': 'inline label - visible with data', 'oneway': 'inline label - visible with data', 'maxspeed': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'bridge': 'inline label - visible with data', 'tunnel': 'inline label - visible with data', });
lyr_lieuxdeculteyakro_7.set('fieldLabels', {'id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_mosquee_8.set('fieldLabels', {'_uid_': 'inline label - visible with data', 'id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_eglises_9.set('fieldLabels', {'_uid_': 'inline label - visible with data', 'id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'code': 'inline label - visible with data', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_eglises_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});