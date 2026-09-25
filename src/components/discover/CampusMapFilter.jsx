import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Typography, Space, Button, Slider, Tooltip } from 'antd';
import {
  EnvironmentOutlined,
  CompassOutlined,
  AimOutlined,
} from '@ant-design/icons';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAuth } from '../../context/AuthContext';

const { Text } = Typography;

// Helper to resolve coordinate of current user based on address or location data
const resolveUserCoordinates = (user) => {
  if (user?.location?.lat && user?.location?.lng) {
    return { lat: user.location.lat, lng: user.location.lng, zoom: 14 };
  }

  const prov = (user?.currentAddress?.province || '').toLowerCase();
  const dist = (user?.currentAddress?.district || '').toLowerCase();
  const ward = (user?.currentAddress?.ward || '').toLowerCase();
  const campus = user?.campus || '';

  // TP.HCM and southern branches
  if (prov.includes('hồ chí minh') || prov.includes('tp.hcm') || campus === 'TP.HCM') {
    if (ward.includes('linh trung') || (dist.includes('thủ đức') && ward.includes('đại học'))) {
      return { lat: 10.8750, lng: 106.8000, zoom: 14 };
    }
    if (dist.includes('bình thạnh')) {
      return { lat: 10.8050, lng: 106.7150, zoom: 14 };
    }
    if (dist.includes('quận 1') || dist.includes('q1')) {
      return { lat: 10.7760, lng: 106.7010, zoom: 14 };
    }
    // Default TP.HCM: 97 Man Thiện, TP. Thủ Đức
    return { lat: 10.8480, lng: 106.7725, zoom: 14 };
  }

  // Hà Nội branches and student neighborhoods
  if (ward.includes('mộ lao')) {
    return { lat: 20.9810, lng: 105.7870, zoom: 14 };
  }
  if (ward.includes('văn quán')) {
    return { lat: 20.9730, lng: 105.7865, zoom: 14 };
  }
  if (ward.includes('triều khúc') || ward.includes('tân triều')) {
    return { lat: 20.9855, lng: 105.7950, zoom: 14 };
  }
  if (dist.includes('thanh xuân') || ward.includes('thanh xuân')) {
    return { lat: 20.9995, lng: 105.8150, zoom: 14 };
  }
  if (dist.includes('cầu giấy')) {
    return { lat: 21.0333, lng: 105.7950, zoom: 14 };
  }

  // Default Hà Nội: Km10 Nguyễn Trãi, Hà Đông
  return { lat: 20.9806, lng: 105.7876, zoom: 14 };
};

// Friendly text label for user's location
const resolveUserLocationLabel = (user) => {
  if (user?.currentAddress?.ward) {
    return user.currentAddress.province
      ? `${user.currentAddress.ward}, ${user.currentAddress.province}`
      : user.currentAddress.ward;
  }
  if (user?.location?.area) {
    return user.location.area;
  }
  return user?.campus === 'TP.HCM'
    ? '97 Man Thiện, TP. Thủ Đức, TP.HCM'
    : 'Km10 Nguyễn Trãi, Hà Đông, Hà Nội';
};

export const CampusMapFilter = ({
  currentUser: propUser,
  maxDistance = 15,
  onDistanceChange,
  compact = false,
}) => {
  const { currentUser: authUser } = useAuth();
  const user = propUser || authUser;

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const circleRadiusRef = useRef(null);

  // User's own coordinate
  const userCoords = useMemo(() => resolveUserCoordinates(user), [user]);
  const userLocationLabel = useMemo(() => resolveUserLocationLabel(user), [user]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current) return;

    try {
      if (mapContainerRef.current._leaflet_id) {
        mapContainerRef.current._leaflet_id = null;
      }

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: [userCoords.lat, userCoords.lng],
          zoom: userCoords.zoom || 14,
          zoomControl: false,
          attributionControl: false,
        });

        // Add Zoom control at top-right
        L.control.zoom({ position: 'topright' }).addTo(map);

        // Google Maps Vietnam Tile Layer in Vietnamese (hl=vi) - Full territorial sovereignty compliance
        L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=vi', {
          subdomains: ['0', '1', '2', '3'],
          maxZoom: 20,
          attribution: 'Bản đồ tuân thủ chủ quyền lãnh thổ Việt Nam (Hoàng Sa & Trường Sa là của Việt Nam 🇻🇳)',
        }).addTo(map);

        // Add persistent sovereignty markers for Vietnam's Hoang Sa and Truong Sa archipelagos
        const sovereigntyLayer = L.layerGroup().addTo(map);

        const hoangSaIcon = L.divIcon({
          className: 'ptit-sovereignty-marker',
          html: `
            <div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%); pointer-events:auto; cursor:pointer;">
              <div style="background:#da251d; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px; box-shadow:0 3px 10px rgba(218,37,29,0.55); border:1.5px solid #ffde00; white-space:nowrap; display:flex; align-items:center; gap:4px;">
                <span>🇻🇳</span><span>Quần đảo Hoàng Sa</span>
              </div>
              <div style="width:10px; height:10px; border-radius:50%; background:#da251d; border:2px solid #ffde00; box-shadow:0 0 8px rgba(218,37,29,0.7); margin-top:2px;"></div>
            </div>
          `,
          iconSize: [0, 0],
        });

        const truongSaIcon = L.divIcon({
          className: 'ptit-sovereignty-marker',
          html: `
            <div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%); pointer-events:auto; cursor:pointer;">
              <div style="background:#da251d; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px; box-shadow:0 3px 10px rgba(218,37,29,0.55); border:1.5px solid #ffde00; white-space:nowrap; display:flex; align-items:center; gap:4px;">
                <span>🇻🇳</span><span>Quần đảo Trường Sa</span>
              </div>
              <div style="width:10px; height:10px; border-radius:50%; background:#da251d; border:2px solid #ffde00; box-shadow:0 0 8px rgba(218,37,29,0.7); margin-top:2px;"></div>
            </div>
          `,
          iconSize: [0, 0],
        });

        L.marker([16.5333, 112.0167], { icon: hoangSaIcon })
          .bindTooltip('<strong>Quần đảo Hoàng Sa</strong><br/>Huyện Hoàng Sa, TP. Đà Nẵng, Việt Nam', { direction: 'top' })
          .addTo(sovereigntyLayer);

        L.marker([9.8750, 114.1500], { icon: truongSaIcon })
          .bindTooltip('<strong>Quần đảo Trường Sa</strong><br/>Huyện Trường Sa, Tỉnh Khánh Hòa, Việt Nam', { direction: 'top' })
          .addTo(sovereigntyLayer);

        const markersLayer = L.layerGroup().addTo(map);
        markersLayerRef.current = markersLayer;

        mapInstanceRef.current = map;

        setTimeout(() => {
          map.invalidateSize();
        }, 250);
      }
    } catch (err) {
      console.warn('Leaflet initialization warning:', err);
    }

    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (e) {
          // ignore cleanup error
        }
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update center & marker & radius circle when user coordinates or maxDistance change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    // 1. Draw Distance Radius Circle centered on the User's Own Location
    const radiusInMeters = Math.min(maxDistance, 20) * 1000;
    if (circleRadiusRef.current) {
      circleRadiusRef.current.remove();
    }

    const radiusCircle = L.circle([userCoords.lat, userCoords.lng], {
      radius: radiusInMeters,
      color: '#e60012',
      weight: 1.8,
      dashArray: '6, 6',
      fillColor: '#e60012',
      fillOpacity: 0.08,
    }).addTo(map);

    circleRadiusRef.current = radiusCircle;

    // 2. Add User's Location Marker Pin
    const userPinHtml = `
      <div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%); pointer-events:auto; cursor:pointer;">
        <div style="background:#e60012; color:#fff; font-size:11px; font-weight:700; padding:4px 10px; border-radius:12px; box-shadow:0 3px 12px rgba(230,0,18,0.5); white-space:nowrap; border:2px solid #fff; display:flex; align-items:center; gap:5px;">
          <span></span><span>Vị trí của bạn</span>
        </div>
        <div style="width:12px; height:12px; border-radius:50%; background:#e60012; border:2.5px solid #fff; box-shadow:0 0 10px rgba(230,0,18,0.7); margin-top:2px;"></div>
      </div>
    `;

    const userPinIcon = L.divIcon({
      className: 'ptit-user-marker',
      html: userPinHtml,
      iconSize: [0, 0],
    });

    const marker = L.marker([userCoords.lat, userCoords.lng], { icon: userPinIcon });
    marker.bindTooltip(`<strong>Vị trí của bạn</strong><br/>${userLocationLabel}<br/>Bán kính tìm kiếm: ~${maxDistance} km`, {
      direction: 'top',
      offset: [0, -32],
    });
    marker.addTo(markersLayer);
  }, [userCoords, maxDistance, userLocationLabel]);

  // Recenter map back to user location
  const handleRecenter = () => {
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([userCoords.lat, userCoords.lng], userCoords.zoom || 14, { duration: 0.8 });
    }
  };

  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 20,
        overflow: 'hidden',
        border: '1px solid #f0f0f0',
        boxShadow: '0 4px 18px rgba(0,0,0,0.04)',
      }}
    >
      {/* Map Header */}
      <div
        style={{
          padding: compact ? '12px 16px' : '14px 20px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
          background: '#fafafa',
        }}
      >
        <Space size={8}>
          <CompassOutlined style={{ color: '#e60012', fontSize: 18 }} />
          <div>
            <Text strong style={{ fontSize: 14 }}>
              Bản đồ
            </Text>
          </div>
        </Space>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tooltip title="Về vị trí của bạn">
            <Button
              size="small"
              icon={<AimOutlined />}
              onClick={handleRecenter}
              style={{ borderRadius: 6 }}
            >
              Về vị trí của bạn
            </Button>
          </Tooltip>
        </div>
      </div>

      {/* Real Interactive Leaflet Map Container */}
      <div style={{ position: 'relative', width: '100%', height: compact ? 260 : 340 }}>
        <div
          ref={mapContainerRef}
          style={{
            width: '100%',
            height: '100%',
            zIndex: 1,
          }}
        />
        {/* User Location Label Overlay Tag */}
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            background: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(6px)',
            padding: '4px 12px',
            borderRadius: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            border: '1px solid #f0f0f0',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            maxWidth: 'calc(100% - 24px)',
          }}
        >
          <EnvironmentOutlined style={{ color: '#e60012', fontSize: 13, flexShrink: 0 }} />
          <Text ellipsis style={{ fontSize: 11, fontWeight: 600, color: '#262626' }}>
            Vị trí của bạn: {userLocationLabel}
          </Text>
        </div>
      </div>

      {/* Map Controls: Distance Radius Slider */}
      <div style={{ padding: '14px 18px', background: '#fafafa' }}>
        <div style={{ marginBottom: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Bán kính tìm kiếm quanh vị trí của bạn
            </Text>
            <Text strong style={{ fontSize: 12, color: '#e60012' }}>
              {maxDistance >= 20 ? 'Toàn thành phố' : `Tối đa ~${maxDistance} km`}
            </Text>
          </div>
          <Slider
            min={1}
            max={20}
            step={1}
            value={maxDistance}
            onChange={onDistanceChange}
            tooltip={{
              formatter: (val) => (val >= 20 ? 'Toàn thành phố' : `~${val} km quanh vị trí của bạn`),
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CampusMapFilter;
