ol.proj.proj4.register(proj4);
//ol.proj.get("ESRI:102100").setExtent([4131037.308571, -511282.756640, 4133465.553118, -510156.444560]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SHAMBACOSOVO_2 = new ol.format.GeoJSON();
var features_SHAMBACOSOVO_2 = format_SHAMBACOSOVO_2.readFeatures(json_SHAMBACOSOVO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'ESRI:102100'});
var jsonSource_SHAMBACOSOVO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHAMBACOSOVO_2.addFeatures(features_SHAMBACOSOVO_2);
var lyr_SHAMBACOSOVO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHAMBACOSOVO_2, 
                style: style_SHAMBACOSOVO_2,
                popuplayertitle: 'SHAMBA COSOVO',
                interactive: true,
                title: '<img src="styles/legend/SHAMBACOSOVO_2.png" /> SHAMBA COSOVO'
            });
var format_SHAMBACOSOVO_3 = new ol.format.GeoJSON();
var features_SHAMBACOSOVO_3 = format_SHAMBACOSOVO_3.readFeatures(json_SHAMBACOSOVO_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'ESRI:102100'});
var jsonSource_SHAMBACOSOVO_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHAMBACOSOVO_3.addFeatures(features_SHAMBACOSOVO_3);
var lyr_SHAMBACOSOVO_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHAMBACOSOVO_3, 
                style: style_SHAMBACOSOVO_3,
                popuplayertitle: 'SHAMBA COSOVO',
                interactive: true,
                title: '<img src="styles/legend/SHAMBACOSOVO_3.png" /> SHAMBA COSOVO'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_SHAMBACOSOVO_2.setVisible(true);lyr_SHAMBACOSOVO_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatelliteHybrid_1,lyr_SHAMBACOSOVO_2,lyr_SHAMBACOSOVO_3];
lyr_SHAMBACOSOVO_2.set('fieldAliases', {'LAT': 'LAT', 'LON': 'LON', 'ALT': 'ALT', 'ACCU': 'ACCU', 'TIME': 'TIME', 'EXPLANATION': 'EXPLANATION', });
lyr_SHAMBACOSOVO_3.set('fieldAliases', {'id': 'id', });
lyr_SHAMBACOSOVO_2.set('fieldImages', {'LAT': '', 'LON': '', 'ALT': '', 'ACCU': '', 'TIME': '', 'EXPLANATION': '', });
lyr_SHAMBACOSOVO_3.set('fieldImages', {'id': '', });
lyr_SHAMBACOSOVO_2.set('fieldLabels', {'LAT': 'header label - always visible', 'LON': 'header label - always visible', 'ALT': 'header label - always visible', 'ACCU': 'header label - always visible', 'TIME': 'header label - always visible', 'EXPLANATION': 'header label - always visible', });
lyr_SHAMBACOSOVO_3.set('fieldLabels', {'id': 'header label - always visible', });
lyr_SHAMBACOSOVO_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});