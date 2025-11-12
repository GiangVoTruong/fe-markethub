import {
  CloseCircleOutlined,
  DeleteOutlined,
  GiftOutlined,
  MinusOutlined,
  PlusOutlined,
  ShoppingCartOutlined,
  TruckOutlined,
} from '@ant-design/icons'
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Col,
  Divider,
  Empty,
  Image,
  InputNumber,
  List,
  Row,
  Space,
  Tag,
  Tooltip,
  Typography,
  message,
} from 'antd'
import { useMemo, useState } from 'react'
import { useCart } from '../hook/useCart'



const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth chụp tai Sony WH-1000XM5',
    price: 8490000,
    originalPrice: 9990000,
    quantity: 1,
    stock: 12,
    shipping: 'fast',
    note: 'Giảm thêm 5% khi thanh toán với thẻ Visa',
    image:
      'https://images.unsplash.com/photo-1677425590877-7798435ed96e?q=80&w=800&auto=format&fit=crop',
    attributes: ['Màu đen', 'Bảo hành 24 tháng'],
  },
  {
    id: '2',
    name: 'Bàn phím cơ Keychron K2 V2 Hot-swap RGB',
    price: 2390000,
    quantity: 2,
    stock: 5,
    shipping: 'free',
    note: 'Freeship toàn quốc',
    image:
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=800&auto=format&fit=crop',
    attributes: ['Switch Brown', 'Keycap PBT'],
  },
  {
    id: '3',
    name: 'Chuột gaming Logitech G Pro X Superlight 2',
    price: 3790000,
    quantity: 1,
    stock: 8,
    shipping: 'standard',
    image:
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop',
    attributes: ['Màu trắng', 'Hàng mới 100%'],
  },
]

const { Title, Text, Paragraph } = Typography

const formatCurrency = (value: number) =>
  value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })

const shippingBadgeMap: Record<
  NonNullable<CartItem['shipping']>,
  { color: string; text: string }
> = {
  free: { color: 'green', text: 'Miễn phí vận chuyển' },
  fast: { color: 'volcano', text: 'Giao nhanh 2H' },
  standard: { color: 'blue', text: 'Giao tiêu chuẩn' },
}

export const CartsComponent = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems)
  const [selectedIds, setSelectedIds] = useState<string[]>(
    mockCartItems.map(item => item.id)
  )

  const handleQuantityChange = (id: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.min(quantity, item.stock) }
          : item
      )
    )
  }

  const handleIncrease = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.min(item.quantity + 1, item.stock),
            }
          : item
      )
    )
  }

  const handleDecrease = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(item.quantity - 1, 1),
            }
          : item
      )
    )
  }

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
    setSelectedIds(prev => prev.filter(itemId => itemId !== id))
    message.success('Đã xóa sản phẩm khỏi giỏ hàng')
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? cartItems.map(item => item.id) : [])
  }

  const handleSelectItem = (id: string, checked: boolean) => {
    setSelectedIds(prev =>
      checked ? [...prev, id] : prev.filter(selectedId => selectedId !== id)
    )
  }

  const selectedItems = useMemo(
    () => cartItems.filter(item => selectedIds.includes(item.id)),
    [cartItems, selectedIds]
  )

  const subtotal = useMemo(
    () =>
      selectedItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [selectedItems]
  )

  const shippingFee = subtotal === 0 ? 0 : subtotal >= 5000000 ? 0 : 30000
  const discount = subtotal >= 3000000 ? subtotal * 0.05 : 0
  const total = subtotal + shippingFee - discount

  const allChecked =
    selectedIds.length === cartItems.length && cartItems.length > 0
  const indeterminate =
    selectedIds.length > 0 && selectedIds.length < cartItems.length


  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f5f5f5',
        padding: '24px',
      }}
    >
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Space size={12} align="center">
            <Badge count={cartItems.length} size="small">
              <ShoppingCartOutlined
                style={{ fontSize: '28px', color: '#1890ff' }}
              />
            </Badge>
            <div>
              <Title level={3} style={{ margin: 0 }}>
                Giỏ hàng của bạn
              </Title>
              <Text type="secondary">
                Quản lý sản phẩm, thay đổi số lượng và lựa chọn phương thức
                thanh toán
              </Text>
            </div>
          </Space>
        </Col>

        <Col xs={24} lg={16}>
          <Card
            title={
              <Space align="center">
                <Checkbox
                  checked={allChecked}
                  indeterminate={indeterminate}
                  onChange={e => handleSelectAll(e.target.checked)}
                />
                <Text>Chọn tất cả ({cartItems.length} sản phẩm)</Text>
              </Space>
            }
            extra={
              <Button
                type="text"
                danger
                onClick={() => {
                  if (selectedIds.length === 0) {
                    message.info('Vui lòng chọn sản phẩm cần xóa')
                    return
                  }
                  setCartItems(prev =>
                    prev.filter(item => !selectedIds.includes(item.id))
                  )
                  setSelectedIds([])
                  message.success('Đã xóa các sản phẩm đã chọn')
                }}
              >
                Xóa đã chọn
              </Button>
            }
            style={{ borderRadius: '16px' }}
            bodyStyle={{ padding: 0 }}
          >
            {cartItems.length === 0 ? (
              <div style={{ padding: '48px 24px' }}>
                <Empty
                  description={
                    <Space direction="vertical" size={4}>
                      <Text strong>Giỏ hàng trống</Text>
                      <Text type="secondary">
                        Bắt đầu mua sắm để thêm sản phẩm vào giỏ nhé!
                      </Text>
                    </Space>
                  }
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              </div>
            ) : (
              <List
                dataSource={cartItems}
                renderItem={item => {
                  const shippingBadge =
                    item.shipping && shippingBadgeMap[item.shipping]

                  const quantityExceedStock = item.quantity >= item.stock

                  return (
                    <List.Item
                      style={{ padding: '24px', alignItems: 'stretch' }}
                      actions={[
                        <Tooltip title="Xóa khỏi giỏ" key="delete">
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => handleRemove(item.id)}
                          />
                        </Tooltip>,
                      ]}
                    >
                      <Space align="start" size={20} style={{ width: '100%' }}>
                        <Checkbox
                          checked={selectedIds.includes(item.id)}
                          onChange={e =>
                            handleSelectItem(item.id, e.target.checked)
                          }
                        />

                        <Image
                          src={item.image}
                          width={120}
                          height={120}
                          preview={false}
                          style={{
                            objectFit: 'cover',
                            borderRadius: '12px',
                            background: '#fafafa',
                          }}
                          fallback="https://via.placeholder.com/120?text=No+Image"
                        />

                        <div style={{ flex: 1 }}>
                          <Space
                            direction="vertical"
                            size={8}
                            style={{ width: '100%' }}
                          >
                            <Space>
                              <Title level={5} style={{ marginBottom: 0 }}>
                                {item.name}
                              </Title>
                              {item.originalPrice && (
                                <Tag color="red">
                                  Giảm{' '}
                                  {formatCurrency(
                                    item.originalPrice - item.price
                                  )}
                                </Tag>
                              )}
                            </Space>

                            {item.attributes && item.attributes.length > 0 && (
                              <Space wrap size={8}>
                                {item.attributes.map(attribute => (
                                  <Tag key={attribute} color="default">
                                    {attribute}
                                  </Tag>
                                ))}
                              </Space>
                            )}

                            <Space align="center">
                              <Space direction="vertical" size={4}>
                                <Space size={12}>
                                  <Text strong style={{ fontSize: '16px' }}>
                                    {formatCurrency(item.price)}
                                  </Text>
                                  {item.originalPrice && (
                                    <Text delete type="secondary">
                                      {formatCurrency(item.originalPrice)}
                                    </Text>
                                  )}
                                </Space>
                              </Space>
                            </Space>
                            <Space align="center" size={8}>
                              <Button
                                icon={<MinusOutlined />}
                                onClick={() => handleDecrease(item.id)}
                                disabled={item.quantity <= 1}
                              />
                              <InputNumber
                                min={1}
                                max={item.stock}
                                value={item.quantity}
                                onChange={value =>
                                  handleQuantityChange(item.id, Number(value))
                                }
                              />
                              <Button
                                icon={<PlusOutlined />}
                                onClick={() => handleIncrease(item.id)}
                                disabled={quantityExceedStock}
                              />
                            </Space>
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              Kho còn {item.stock} sản phẩm
                            </Text>
                            <Space size={12} wrap>
                              {shippingBadge && (
                                <Tag color={shippingBadge.color}>
                                  {shippingBadge.text}
                                </Tag>
                              )}
                              {item.note && (
                                <Tag icon={<GiftOutlined />} color="purple">
                                  {item.note}
                                </Tag>
                              )}
                              {quantityExceedStock && (
                                <Tag icon={<CloseCircleOutlined />} color="red">
                                  Đã đạt giới hạn tồn kho
                                </Tag>
                              )}
                            </Space>
                          </Space>
                        </div>
                      </Space>
                    </List.Item>
                  )
                }}
              />
            )}
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Space direction="vertical" size={24} style={{ width: '100%' }}>
            <Card
              title="Thông tin đơn hàng"
              style={{ borderRadius: '16px' }}
              headStyle={{ fontWeight: 600 }}
            >
              {selectedItems.length === 0 ? (
                <Paragraph type="secondary">
                  Vui lòng chọn sản phẩm để hiển thị chi tiết đơn hàng.
                </Paragraph>
              ) : (
                <Space direction="vertical" size={16} style={{ width: '100%' }}>
                  <Space
                    align="center"
                    size={8}
                    style={{ justifyContent: 'space-between', width: '100%' }}
                  >
                    <Text type="secondary">Số lượng sản phẩm</Text>
                    <Text>{selectedItems.length}</Text>
                  </Space>

                  <Space
                    align="center"
                    size={8}
                    style={{ justifyContent: 'space-between', width: '100%' }}
                  >
                    <Text type="secondary">Tạm tính</Text>
                    <Text strong>{formatCurrency(subtotal)}</Text>
                  </Space>

                  <Space
                    align="center"
                    size={8}
                    style={{ justifyContent: 'space-between', width: '100%' }}
                  >
                    <Space size={6} align="center">
                      <TruckOutlined style={{ color: '#52c41a' }} />
                      <Text type="secondary">Phí vận chuyển</Text>
                    </Space>
                    <Text strong>
                      {shippingFee === 0
                        ? 'Miễn phí'
                        : formatCurrency(shippingFee)}
                    </Text>
                  </Space>

                  {discount > 0 && (
                    <Space
                      align="center"
                      size={8}
                      style={{ justifyContent: 'space-between', width: '100%' }}
                    >
                      <Text type="secondary" style={{ color: '#cf1322' }}>
                        Giảm giá (5%)
                      </Text>
                      <Text strong style={{ color: '#cf1322' }}>
                        -{formatCurrency(discount)}
                      </Text>
                    </Space>
                  )}

                  <Divider style={{ margin: '8px 0' }} />

                  <Space
                    align="center"
                    size={8}
                    style={{ justifyContent: 'space-between', width: '100%' }}
                  >
                    <Text strong style={{ fontSize: '16px' }}>
                      Tổng thanh toán
                    </Text>
                    <Text strong style={{ fontSize: '20px', color: '#fa541c' }}>
                      {formatCurrency(total)}
                    </Text>
                  </Space>

                  <Button type="primary" size="large" block>
                    Tiến hành thanh toán
                  </Button>
                </Space>
              )}
            </Card>

            <Card
              title="Ưu đãi hiện có"
              style={{ borderRadius: '16px' }}
              headStyle={{ fontWeight: 600 }}
            >
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <Space align="baseline" size={12} wrap>
                  <GiftOutlined
                    style={{ fontSize: '20px', color: '#fa8c16' }}
                  />
                  <div>
                    <Text strong>Nhập mã FREESHIP</Text>
                    <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                      Miễn phí vận chuyển cho đơn từ 1.000.000 VNĐ
                    </Paragraph>
                  </div>
                </Space>

                <Space align="baseline" size={12} wrap>
                  <GiftOutlined
                    style={{ fontSize: '20px', color: '#52c41a' }}
                  />
                  <div>
                    <Text strong>Thanh toán VNPAY</Text>
                    <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                      Hoàn ngay 5% tối đa 200.000 VNĐ
                    </Paragraph>
                  </div>
                </Space>

                <Space align="baseline" size={12} wrap>
                  <GiftOutlined
                    style={{ fontSize: '20px', color: '#2f54eb' }}
                  />
                  <div>
                    <Text strong>Thành viên MarketHub</Text>
                    <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                      Tích thêm 2x điểm thưởng cho mỗi đơn hàng
                    </Paragraph>
                  </div>
                </Space>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>
    </div>
  )
}
