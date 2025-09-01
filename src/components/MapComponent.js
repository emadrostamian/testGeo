import React, { useRef, useEffect, useState } from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat, toLonLat } from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Draw, { createBox } from 'ol/interaction/Draw';
import { Style, Stroke } from 'ol/style';

const MapComponent = ({ onDrawEnd }) => {
  const mapRef = useRef();
  const [map, setMap] = useState(null);
  const [drawInteraction, setDrawInteraction] = useState(null);

  useEffect(() => {
    // Iran's approximate bounding box in EPSG:4326
    const iranExtent = [44.0, 25.0, 63.5, 40.0];
    const transformedExtent = fromLonLat([iranExtent[0], iranExtent[1]]).concat(fromLonLat([iranExtent[2], iranExtent[3]]));

    const vectorSource = new VectorSource();
    const vectorLayer = new VectorLayer({
      source: vectorSource,
      style: new Style({
        stroke: new Stroke({
          color: 'rgba(255, 0, 0, 0.8)',
          width: 3,
        }),
      }),
    });

    const initialMap = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        vectorLayer,
      ],
      view: new View({
        center: fromLonLat([53.6880, 32.4279]), // Center of Iran
        zoom: 5,
        extent: transformedExtent,
        constrainOnlyCenter: true,
      }),
    });

    setMap(initialMap);

    // Tool for drawing the exploration rectangle
    const draw = new Draw({
      source: vectorSource,
      type: 'Circle', // We use Circle with a custom geometry function to draw rectangles
      geometryFunction: createBox(),
    });

    initialMap.addInteraction(draw);
    setDrawInteraction(draw);

    draw.on('drawend', (event) => {
      const feature = event.feature;
      const geometry = feature.getGeometry();
      const coordinates = geometry.getCoordinates();

      // Get the extent of the drawn box
      const extent = geometry.getExtent();
      const bottomLeft = toLonLat(extent.slice(0, 2));
      const topRight = toLonLat(extent.slice(2, 4));

      console.log('Rectangle drawn. BottomLeft:', bottomLeft, 'TopRight:', topRight);

      // Disable drawing after the first rectangle is drawn
      initialMap.removeInteraction(draw);

      // Pass the feature to the parent component
      onDrawEnd(feature);
    });

    return () => {
      if (initialMap) {
        initialMap.setTarget(undefined);
      }
    };
  }, [onDrawEnd]);

  return <div ref={mapRef} className="map-container" />;
};

export default MapComponent;
