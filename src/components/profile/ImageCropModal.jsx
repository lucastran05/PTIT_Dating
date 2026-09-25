import React, { useState, useRef, useEffect } from 'react';
import { Modal, Slider, Button, Space, Typography } from 'antd';
import {
  RotateRightOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
  CheckOutlined,
  CloseOutlined,
  UndoOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

const CROP_SIZE = 280; // Diameter / side length of crop mask in pixels

export const ImageCropModal = ({ visible, imageSrc, onClose, onCropComplete }) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const imageRef = useRef(null);

  // Reset state when opening modal with a new image
  useEffect(() => {
    if (visible) {
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
      setIsProcessing(false);
    }
  }, [visible, imageSrc]);

  // Pointer drag events for panning
  const handlePointerDown = (e) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch (err) {
      // ignore pointer capture error
    }
    dragStartRef.current = {
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
  };

  // Support mouse wheel zooming
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom((prev) => Math.min(3, Math.max(1, +(prev + delta).toFixed(2))));
  };

  // Perform canvas cropping safely with fallback
  const handleApplyCrop = () => {
    if (!imageRef.current) {
      if (imageSrc) onCropComplete(imageSrc);
      onClose();
      return;
    }

    setIsProcessing(true);
    const img = imageRef.current;

    // If image has not fully loaded into DOM yet, fallback to original
    if (!img.complete || img.naturalWidth === 0) {
      onCropComplete(imageSrc);
      setIsProcessing(false);
      onClose();
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const outputSize = 500; // Output square size for crisp avatar resolution
      canvas.width = outputSize;
      canvas.height = outputSize;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        onCropComplete(imageSrc);
        setIsProcessing(false);
        onClose();
        return;
      }

      // Ratio between output resolution and display viewport
      const scaleRatio = outputSize / CROP_SIZE;

      ctx.save();
      // Move origin to center of output canvas
      ctx.translate(outputSize / 2, outputSize / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(zoom, zoom);

      // Calculate natural aspect ratio fitting
      const imgAspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
      let drawWidth, drawHeight;
      if (imgAspect > 1) {
        drawHeight = outputSize;
        drawWidth = outputSize * imgAspect;
      } else {
        drawWidth = outputSize;
        drawHeight = outputSize / imgAspect;
      }

      // Apply pan offset scaled to canvas
      const drawX = -drawWidth / 2 + offset.x * scaleRatio * (1 / zoom);
      const drawY = -drawHeight / 2 + offset.y * scaleRatio * (1 / zoom);

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();

      const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
      onCropComplete(croppedDataUrl);
      setIsProcessing(false);
      onClose();
    } catch (err) {
      console.warn('[ImageCropModal] Canvas export CORS/taint warning, applying original source:', err);
      // Fallback: apply the imageSrc directly so the user is never blocked or stuck!
      onCropComplete(imageSrc);
      setIsProcessing(false);
      onClose();
    }
  };

  return (
    <Modal
      title={
        <Space>
          <span>Cắt & Chỉnh sửa ảnh đại diện</span>
        </Space>
      }
      open={visible}
      onCancel={onClose}
      width={460}
      centered
      destroyOnClose
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <Button
            key="cancel"
            icon={<CloseOutlined />}
            onClick={onClose}
            style={{ borderRadius: 10 }}
          >
            Hủy
          </Button>
          <Button
            key="submit"
            type="primary"
            icon={<CheckOutlined />}
            loading={isProcessing}
            onClick={handleApplyCrop}
            style={{
              background: '#e60012',
              borderColor: '#e60012',
              borderRadius: 10,
              fontWeight: 600,
            }}
          >
            Áp dụng ảnh này
          </Button>
        </div>
      }
    >
      <div style={{ textAlign: 'center', padding: '8px 0' }}>
        <Text type="secondary" style={{ fontSize: 13, display: 'block', marginBottom: 14 }}>
          Kéo ảnh để di chuyển, cuộn chuột hoặc dùng thanh trượt để phóng to / thu nhỏ
        </Text>

        {/* Cropping Viewport Container */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          style={{
            width: CROP_SIZE,
            height: CROP_SIZE,
            margin: '0 auto',
            borderRadius: 24,
            overflow: 'hidden',
            position: 'relative',
            cursor: isDragging ? 'grabbing' : 'grab',
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            border: '2px dashed #e60012',
            background: '#1f1f1f',
            touchAction: 'none',
          }}
        >
          {/* Mask circle overlay outline */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2px solid rgba(255, 255, 255, 0.85)',
              boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />

          {/* Target Image being transformed */}
          <img
            ref={imageRef}
            src={imageSrc}
            crossOrigin="anonymous"
            alt="Crop target"
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Zoom & Rotate Controls */}
        <div style={{ marginTop: 20, padding: '0 12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <ZoomOutOutlined style={{ color: '#8c8c8c', fontSize: 16 }} />
            <Slider
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={setZoom}
              style={{ flex: 1, margin: '0 8px' }}
              tooltip={{ formatter: (val) => `${val.toFixed(2)}x` }}
            />
            <ZoomInOutlined style={{ color: '#8c8c8c', fontSize: 16 }} />
          </div>

          <Space size="middle">
            <Button
              icon={<RotateRightOutlined />}
              onClick={handleRotate}
              style={{ borderRadius: 8 }}
            >
              Xoay 90°
            </Button>
            <Button
              icon={<UndoOutlined />}
              onClick={handleReset}
              style={{ borderRadius: 8 }}
            >
              Đặt lại
            </Button>
          </Space>
        </div>
      </div>
    </Modal>
  );
};

export default ImageCropModal;
