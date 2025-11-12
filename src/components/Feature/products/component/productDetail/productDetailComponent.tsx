import {
  CarOutlined,
  HeartOutlined,
  HomeOutlined,
  SafetyOutlined,
  ShareAltOutlined,
  ShoppingCartOutlined,
  SyncOutlined,
} from '@ant-design/icons'
import {
  Breadcrumb,
  Button,
  Card,
  Col,
  Divider,
  InputNumber,
  Layout,
  Rate,
  Row,
  Space,
  Tabs,
  Tag,
  Typography,
} from 'antd'
import { useState } from 'react'
import type { ProductDetailDto } from '../../dto/productDetail.dto'
import { useProductDetail } from '../../hook/useProductDetail'

const { Content } = Layout
const { Title, Text, Paragraph } = Typography

export const ProductDetailComponent = () => {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('black')
  const [selectedSize, setSelectedSize] = useState('M')
  const [activeTab, setActiveTab] = useState('description')
  const { data: productDetail } = useProductDetail()
  // const { data: ProductRelated } = useProductRelated()

  const colors = [
    { name: 'black', label: 'Đen', class: '#000000' },
    { name: 'blue', label: 'Xanh', class: '#1890ff' },
    { name: 'red', label: 'Đỏ', class: '#ff4d4f' },
    { name: 'white', label: 'Trắng', class: '#ffffff' },
  ]

  const sizes = ['S', 'M', 'L', 'XL']

  const breadcrumbItems = [
    {
      title: (
        <>
          <HomeOutlined />
          <span>Trang chủ</span>
        </>
      ),
      href: '/',
    },
    {
      title: 'Điện tử',
      href: '/products/electronics',
    },
    {
      title: 'Tai nghe',
      href: '/products/headphones',
    },
    {
      title: 'Wireless Headphones Pro',
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {productDetail && (
        <Content style={{ padding: '16px 24px' }}>
          {/* Breadcrumb */}
          <Breadcrumb
            items={breadcrumbItems}
            style={{ marginBottom: '16px' }}
          />

          {/* Product Section */}
          <Row gutter={[32, 32]}>
            {/* Image Gallery */}
            <Col xs={24} lg={12}>
              <Card
                className=" bg-gradient-to-br from-[#f9f0ff] to-[#fff0f6] rounded-2xl h-[400px] flex items-center justify-center mb-4 
            "
              >
                {productDetail?.image ? (
                  <img
                    src={productDetail.image}
                    alt="product"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[48px]">🛍️</span>
                )}
              </Card>
              <Row gutter={[16, 16]} className="mt-4">
                {productDetail?.image?.map((img: string, idx: number) => (
                  <Col key={idx} span={6}>
                    <Card
                      hoverable
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={img}
                        alt="product"
                        className="text-[32px] w-[100px] h-[100px]"
                      />
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>

            {/* Product Info */}
            <Col xs={24} lg={12}>
              <Card style={{ borderRadius: '16px' }}>
                <Title level={2} style={{ marginBottom: '16px' }}>
                  {productDetail.productName}
                </Title>

                {/* Rating */}
                <Space size="middle" style={{ marginBottom: '16px' }}>
                  <Rate disabled defaultValue={productDetail?.averageRating} />
                  <Text type="secondary">
                    {productDetail?.averageRating} (
                    {productDetail?.totalReviews} đánh giá)
                  </Text>
                  <Text type="secondary">
                    | Đã bán: {productDetail?.orderItems[0].quantity}
                  </Text>
                </Space>

                {/* Price */}
                <Card className="bg-gradient-to-br from-[#fafafa] to-[#f5f5f5] rounded-2xl">
                  <Space align="baseline" size="large">
                    <Title level={2} className="m-0 text-[#722ed1]">
                      {Number(
                        productDetail?.price *
                          (1 - Number(productDetail?.discountPrice) / 100)
                      ).toLocaleString('vi-VN')}{' '}
                      VNĐ
                    </Title>

                    <Text delete type="secondary" style={{ fontSize: '20px' }}>
                      {Number(productDetail?.price)?.toLocaleString('vi-VN')}VNĐ
                    </Text>
                    <Tag
                      color="red"
                      style={{ fontSize: '14px', padding: '4px 12px' }}
                    >
                      {Number(productDetail?.discountPrice)}%
                    </Tag>
                  </Space>
                </Card>

                {/* Color Selection */}
                <div className="mb-6 mt-6">
                  <Text
                    strong
                    style={{ display: 'block', marginBottom: '12px' }}
                  >
                    Màu sắc:
                  </Text>
                  <Space size="middle">
                    {colors.map(color => (
                      <Button
                        key={color.name}
                        shape="circle"
                        size="large"
                        style={{
                          width: '48px',
                          height: '48px',
                          background: color.class,
                          border:
                            selectedColor === color.name
                              ? '4px solid #722ed1'
                              : '2px solid #d9d9d9',
                          borderColor:
                            selectedColor === color.name
                              ? '#722ed1'
                              : '#d9d9d9',
                        }}
                        onClick={() => setSelectedColor(color.name)}
                        title={color.label}
                      />
                    ))}
                  </Space>
                </div>

                {/* Size Selection */}
                <div style={{ marginBottom: '24px' }}>
                  <Text
                    strong
                    style={{ display: 'block', marginBottom: '12px' }}
                  >
                    Kích thước:
                  </Text>
                  <Space>
                    {sizes.map(size => (
                      <Button
                        key={size}
                        type={selectedSize === size ? 'primary' : 'default'}
                        size="large"
                        onClick={() => setSelectedSize(size)}
                        style={{
                          minWidth: '60px',
                        }}
                      >
                        {size}
                      </Button>
                    ))}
                  </Space>
                </div>

                {/* Quantity */}
                <div style={{ marginBottom: '24px' }}>
                  <Text
                    strong
                    style={{ display: 'block', marginBottom: '12px' }}
                  >
                    Số lượng:
                  </Text>
                  <Space size="large">
                    <InputNumber
                      min={1}
                      value={quantity}
                      onChange={value => setQuantity(value || 1)}
                      size="large"
                      style={{ width: '120px' }}
                    />
                    <Text type="secondary">Còn 156 sản phẩm</Text>
                  </Space>
                </div>

                {/* Action Buttons */}
                <Space
                  size="middle"
                  style={{ marginBottom: '24px', width: '100%' }}
                >
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    block
                    style={{
                      background: 'linear-gradient(to right, #722ed1, #eb2f96)',
                      border: 'none',
                      height: '48px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                    }}
                  >
                    Thêm vào giỏ
                  </Button>
                  <Button
                    size="large"
                    icon={<HeartOutlined />}
                    style={{ height: '48px', width: '48px' }}
                  />
                  <Button
                    size="large"
                    icon={<ShareAltOutlined />}
                    style={{ height: '48px', width: '48px' }}
                  />
                </Space>

                <Divider />

                {/* Features */}
                <Row gutter={16}>
                  <Col span={8} style={{ textAlign: 'center' }}>
                    <CarOutlined
                      style={{
                        fontSize: '28px',
                        color: '#722ed1',
                        marginBottom: '8px',
                      }}
                    />
                    <Text strong style={{ display: 'block' }}>
                      Miễn phí vận chuyển
                    </Text>
                  </Col>
                  <Col span={8} style={{ textAlign: 'center' }}>
                    <SafetyOutlined
                      style={{
                        fontSize: '28px',
                        color: '#722ed1',
                        marginBottom: '8px',
                      }}
                    />
                    <Text strong style={{ display: 'block' }}>
                      Bảo hành 12 tháng
                    </Text>
                  </Col>
                  <Col span={8} style={{ textAlign: 'center' }}>
                    <SyncOutlined
                      style={{
                        fontSize: '28px',
                        color: '#722ed1',
                        marginBottom: '8px',
                      }}
                    />
                    <Text strong style={{ display: 'block' }}>
                      Đổi trả 7 ngày
                    </Text>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>

          {/* Product Details Tabs */}
          <Card style={{ marginTop: '48px', borderRadius: '16px' }}>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              size="large"
              items={[
                {
                  key: 'description',
                  label: 'Mô tả',
                  children: (
                    <div>
                      <Title level={4}>Về sản phẩm</Title>
                      <Paragraph>{productDetail?.description}</Paragraph>
                    </div>
                  ),
                },
              ]}
            />
          </Card>

          {/* Related Products */}
          <div style={{ marginTop: '48px' }}>
            <Title level={3} style={{ marginBottom: '24px' }}>
              Sản phẩm liên quan
            </Title>
            <Row gutter={[24, 24]}>
              {productDetail?.relatedProducts.map(
                (product: ProductDetailDto) => (
                  <Col key={product.productId} xs={12} lg={6}>
                    <Card
                      hoverable
                      cover={
                        <img
                          style={{
                            height: '160px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background:
                              'linear-gradient(to bottom right, #f9f0ff, #fff0f6)',
                            fontSize: '64px',
                          }}
                          src={product.image?.[0]}
                        />
                      }
                    >
                      <Space
                        direction="vertical"
                        size="small"
                        style={{ width: '100%' }}
                      >
                        <Space>
                          <Rate
                            disabled
                            defaultValue={product.averageRating}
                            allowHalf
                          />
                          <Text>
                            {product.averageRating} ({product.totalReviews} đánh
                            giá)
                          </Text>
                        </Space>
                        <Text strong style={{ display: 'block' }}>
                          {product.productName}
                        </Text>
                        <Text
                          strong
                          style={{
                            fontSize: '18px',
                            color: '#722ed1',
                          }}
                        >
                          {Number(product.price)?.toLocaleString('vi-VN')}VNĐ
                        </Text>
                      </Space>
                    </Card>
                  </Col>
                )
              )}
            </Row>
          </div>
        </Content>
      )}
    </Layout>
  )
}

export default ProductDetailComponent
