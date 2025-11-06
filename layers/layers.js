ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32647").setExtent([745968.160857, 1502586.267156, 747386.361608, 1503510.977634]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_DTM050_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DTM0.50<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DTM050_1.png",
            attributions: ' ',
            projection: 'EPSG:32647',
            alwaysInRange: true,
            imageExtent: [746367.175330, 1502605.428552, 747122.675330, 1503432.928552]
        })
    });
var lyr_Elevation_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Elevation<br />\
    <img src="styles/legend/Elevation_2_0.png" /> 14.2865<br />\
    <img src="styles/legend/Elevation_2_1.png" /> 16.6875<br />\
    <img src="styles/legend/Elevation_2_2.png" /> 19.0884<br />\
    <img src="styles/legend/Elevation_2_3.png" /> 21.4893<br />\
    <img src="styles/legend/Elevation_2_4.png" /> 23.8902<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Elevation_2.png",
            attributions: ' ',
            projection: 'EPSG:32647',
            alwaysInRange: true,
            imageExtent: [746367.175330, 1502605.428552, 747122.675330, 1503432.928552]
        })
    });
var format_Contours_3 = new ol.format.GeoJSON();
var features_Contours_3 = format_Contours_3.readFeatures(json_Contours_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32647'});
var jsonSource_Contours_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Contours_3.addFeatures(features_Contours_3);
var lyr_Contours_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Contours_3, 
                style: style_Contours_3,
                popuplayertitle: 'Contours',
                interactive: true,
                title: '<img src="styles/legend/Contours_3.png" /> Contours'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_DTM050_1.setVisible(true);lyr_Elevation_2.setVisible(true);lyr_Contours_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_DTM050_1,lyr_Elevation_2,lyr_Contours_3];
lyr_Contours_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', });
lyr_Contours_3.set('fieldImages', {'fid': 'TextEdit', 'ID': 'Range', 'ELEV': 'TextEdit', });
lyr_Contours_3.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ELEV': 'inline label - always visible', });
lyr_Contours_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});