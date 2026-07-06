var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PendataanLokasi_1 = new ol.format.GeoJSON();
var features_PendataanLokasi_1 = format_PendataanLokasi_1.readFeatures(json_PendataanLokasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PendataanLokasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PendataanLokasi_1.addFeatures(features_PendataanLokasi_1);
var lyr_PendataanLokasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PendataanLokasi_1, 
                style: style_PendataanLokasi_1,
                popuplayertitle: 'Pendataan Lokasi',
                interactive: true,
                title: '<img src="styles/legend/PendataanLokasi_1.png" /> Pendataan Lokasi'
            });

lyr_ESRISatellite_0.setVisible(true);lyr_PendataanLokasi_1.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_PendataanLokasi_1];
lyr_PendataanLokasi_1.set('fieldAliases', {'Id': 'Id', 'Alamat': 'Alamat', 'Zonasi': 'Zonasi', 'Keterangan': 'Keterangan', });
lyr_PendataanLokasi_1.set('fieldImages', {'Id': '', 'Alamat': '', 'Zonasi': '', 'Keterangan': '', });
lyr_PendataanLokasi_1.set('fieldLabels', {'Id': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Zonasi': 'inline label - always visible', 'Keterangan': 'header label - always visible', });
lyr_PendataanLokasi_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});