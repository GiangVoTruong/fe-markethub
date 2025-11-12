import {
  FilterOutlined,
  HeartOutlined,
  HomeOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons'
import {
  Breadcrumb,
  Button,
  Card,
  Col,
  Empty,
  Input,
  Layout,
  Pagination,
  Radio,
  Rate,
  Row,
  Select,
  Slider,
  Space,
  Spin,
  Tag,
  Typography,
} from 'antd'
import _ from 'lodash'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { categoriesDto } from '../../dto/categories.dto'
import type {
  ProductListItemDto,
  ProductListQueryParams,
} from '../../dto/productList.dto'
import { useCategory } from '../../hook/useCategory'
import { useProducts } from '../../hook/useProducts'
import { useCart } from '@/components/Feature/carts/hook/useCart'

const { Content } = Layout
const { Title, Text } = Typography
const { Option } = Select

export const ProductsComponent = () => {
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>()
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000])
  const [sortValue, setSortValue] = useState<string>('')
  const [selectedRating, setSelectedRating] = useState<number>()

  // Handle sort change
  const handleSortChange = (value: string) => {
    setSortValue(value)
    setCurrentPage(1)
  }

  const debouncedPriceChange = useMemo(
    () =>
      _.debounce((value: number[]) => {
        setPriceRange(value as [number, number])
        setCurrentPage(1)
      }, 350),
    []
  )

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedPriceChange.cancel()
    }
  }, [debouncedPriceChange])

  const params: ProductListQueryParams = useMemo(() => {
    const [sortBy, sortOrder] = sortValue.split('-')
    const hasPriceFilter = priceRange[0] !== 0 || priceRange[1] !== 10000000

    return {
      search: searchTerm || undefined,
      categoryId: selectedCategory,
      priceRange: hasPriceFilter
        ? `${priceRange[0]}-${priceRange[1]}`
        : undefined,
      sortBy,
      sortOrder: sortOrder as 'ASC' | 'DESC',
      page: currentPage,
      pagesize: pageSize,
      ratingRange: selectedRating,
    }
  }, [
    searchTerm,
    selectedCategory,
    priceRange,
    sortValue,
    currentPage,
    pageSize,
    selectedRating,
  ])

  const { data, isLoading, error } = useProducts(params)
  const { categories } = useCategory()

  const debouncedSearch = useMemo(
    () =>
      _.debounce((value: string) => {
        setSearchTerm(value)
        setCurrentPage(1)
      }, 350),
    []
  )

  useEffect(() => {
    return () => {
      debouncedSearch.cancel()
    }
  }, [debouncedSearch])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    debouncedSearch(value)
  }

  const handleProductClick = (productId: string) => {
    navigate(`/products/${productId}`)
  }

  const formatPrice = (price: number) => {
    return Number(price).toLocaleString('vi-VN')
  }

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
      title: 'Danh sách sản phẩm',
    },
  ]
  const { carts } = useCart()
  console.log(carts)
  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Content style={{ padding: '16px 24px' }}>
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} style={{ marginBottom: '24px' }} />

        <Row gutter={[24, 24]}>
          {/* Sidebar Filter */}
          <Col xs={24} lg={6}>
            <Card
              title={
                <Space>
                  <FilterOutlined />
                  <span>Bộ lọc</span>
                </Space>
              }
              style={{ borderRadius: '16px', position: 'sticky', top: '20px' }}
              extra={
                <Button
                  type="link"
                  size="small"
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory(undefined)
                    setPriceRange([0, 10000000])
                    setSortValue('')
                    setSelectedRating(undefined)
                    setCurrentPage(1)
                    debouncedSearch.cancel()
                  }}
                >
                  Xóa bộ lọc
                </Button>
              }
            >
              {/* Category Filter */}
              <div style={{ marginBottom: '24px' }}>
                <Title level={5} style={{ marginBottom: '12px' }}>
                  Danh mục
                </Title>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Radio.Group
                    style={{ width: '100%' }}
                    value={selectedCategory}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Radio
                        value={undefined}
                        onChange={() => {
                          setSelectedCategory(undefined)
                          setCurrentPage(1)
                        }}
                      >
                        Tất cả
                      </Radio>
                      {categories.map((category: categoriesDto) => (
                        <Radio
                          key={category.categoryId}
                          value={category.categoryId}
                          onChange={() => {
                            setSelectedCategory(category.categoryId)
                            setCurrentPage(1)
                          }}
                        >
                          {category.categoryName}
                        </Radio>
                      ))}
                    </Space>
                  </Radio.Group>
                </Space>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <Title level={5} style={{ marginBottom: '12px' }}>
                  Khoảng giá
                </Title>
                <Slider
                  range
                  min={0}
                  max={10000000}
                  step={100000}
                  defaultValue={priceRange}
                  onChange={debouncedPriceChange}
                  tooltip={{
                    formatter: value => `${formatPrice(value || 0)} VNĐ`,
                  }}
                />
                <Space
                  style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    marginTop: '8px',
                  }}
                >
                  <Text type="secondary">{formatPrice(0)} VNĐ</Text>
                  <Text type="secondary">{formatPrice(10000000)} VNĐ</Text>
                </Space>
              </div>

              {/* Rating Filter */}
              <div style={{ marginBottom: '24px' }}>
                <Title level={5} style={{ marginBottom: '12px' }}>
                  Đánh giá
                </Title>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Radio.Group
                    style={{ width: '100%' }}
                    value={selectedRating}
                    onChange={e => {
                      setSelectedRating(e.target.value)
                      setCurrentPage(1)
                    }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Radio value={undefined}>Tất cả</Radio>
                      <Radio value={5}>
                        <Space>
                          <Rate disabled defaultValue={5} />
                          <span>Trở lên</span>
                        </Space>
                      </Radio>
                      <Radio value={4}>
                        <Space>
                          <Rate disabled defaultValue={4} />
                          <span>Trở lên</span>
                        </Space>
                      </Radio>
                      <Radio value={3}>
                        <Space>
                          <Rate disabled defaultValue={3} />
                          <span>Trở lên</span>
                        </Space>
                      </Radio>
                      <Radio value={2}>
                        <Space>
                          <Rate disabled defaultValue={2} />
                          <span>Trở lên</span>
                        </Space>
                      </Radio>
                    </Space>
                  </Radio.Group>
                </Space>
              </div>
            </Card>
          </Col>

          {/* Main Content */}
          <Col xs={24} lg={18}>
            {/* Search and Sort Bar */}
            <Card style={{ borderRadius: '16px', marginBottom: '24px' }}>
              <Row gutter={[16, 16]} align="middle">
                <Col xs={24} md={12}>
                  <Input
                    size="large"
                    placeholder="Tìm kiếm sản phẩm..."
                    prefix={<SearchOutlined />}
                    allowClear
                    onChange={handleSearchChange}
                    defaultValue={searchTerm}
                  />
                </Col>
                <Col xs={24} md={12}>
                  <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                    <Text strong>Sắp xếp:</Text>
                    <Select
                      size="large"
                      style={{ width: 200 }}
                      value={sortValue}
                      onChange={handleSortChange}
                    >
                      <Option value="createdAt-DESC">Mới nhất</Option>
                      <Option value="createdAt-ASC">Cũ nhất</Option>
                      <Option value="price-ASC">Giá tăng dần</Option>
                      <Option value="price-DESC">Giá giảm dần</Option>
                      {/* <Option value="averageRating-DESC">
                        Đánh giá cao nhất
                      </Option> */}
                      {/* <Option value="quantity-DESC">Bán chạy nhất</Option> */}
                    </Select>
                  </Space>
                </Col>
              </Row>
            </Card>

            {/* Products Grid */}
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '48px' }}>
                <Spin size="large" tip="Đang tải sản phẩm..." />
              </div>
            ) : error ? (
              <Empty
                description={
                  <div>
                    <Text
                      type="danger"
                      style={{ display: 'block', marginBottom: '8px' }}
                    >
                      Đã xảy ra lỗi khi tải sản phẩm
                    </Text>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      Vui lòng thử lại sau
                    </Text>
                  </div>
                }
                style={{ padding: '48px' }}
              />
            ) : !data?.data || data.data.length === 0 ? (
              <Empty
                description="Không tìm thấy sản phẩm nào"
                style={{ padding: '48px' }}
              />
            ) : (
              <>
                <Row gutter={[16, 24]}>
                  {data.data.map((product: ProductListItemDto) => {
                    return (
                      <Col key={product.productId} xs={12} sm={8} lg={6}>
                        <Card
                          hoverable
                          onClick={() => handleProductClick(product.productId)}
                          style={{
                            borderRadius: '16px',
                            height: '100%',
                            overflow: 'hidden',
                          }}
                          cover={
                            <div
                              style={{
                                height: '200px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background:
                                  'linear-gradient(to bottom right, #f9f0ff, #fff0f6)',
                                position: 'relative',
                              }}
                            >
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={product.productName}
                                  style={{
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                              ) : (
                                <span style={{ fontSize: '48px' }}>🛍️</span>
                              )}
                              {!!product.discountPrice && (
                                <Tag
                                  color="red"
                                  style={{
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    fontSize: '12px',
                                    padding: '2px 8px',
                                  }}
                                >
                                  Sale {Number(product.discountPrice)}%
                                </Tag>
                              )}
                            </div>
                          }
                          actions={[
                            <Button
                              type="text"
                              icon={<HeartOutlined />}
                              key="favorite"
                              onClick={e => {
                                e.stopPropagation()
                                // Handle favorite
                              }}
                            />,
                            <Button
                              type="text"
                              icon={<ShoppingCartOutlined />}
                              key="cart"
                              onClick={e => {
                                e.stopPropagation()
                                // Handle add to cart
                              }}
                            />,
                          ]}
                        >
                          <Space
                            direction="vertical"
                            size="small"
                            style={{ width: '100%' }}
                          >
                            <Text
                              strong
                              ellipsis
                              style={{
                                display: 'block',
                                minHeight: '40px',
                                fontSize: '14px',
                              }}
                            >
                              {product.productName}
                            </Text>

                            <Space size="small">
                              <Rate
                                disabled
                                defaultValue={product.averageRating || 0}
                                allowHalf
                                style={{ fontSize: '12px' }}
                              />
                              <Text
                                type="secondary"
                                style={{ fontSize: '12px' }}
                              >
                                ({product.totalReviews || 0})
                              </Text>
                            </Space>

                            <Space
                              direction="vertical"
                              size={0}
                              style={{ width: '100%' }}
                            >
                              <Text
                                strong
                                style={{
                                  fontSize: '16px',
                                  color: '#722ed1',
                                }}
                              >
                                {formatPrice(
                                  product.price *
                                    (1 - product.discountPrice / 100)
                                )}
                                VNĐ
                              </Text>
                              {!!product.discountPrice && (
                                <Text
                                  delete
                                  type="secondary"
                                  style={{ fontSize: '12px' }}
                                >
                                  {formatPrice(product.price)} VNĐ
                                </Text>
                              )}
                            </Space>

                            {!!product.totalSold && (
                              <Text
                                type="secondary"
                                style={{ fontSize: '12px' }}
                              >
                                Đã bán: {product.totalSold}
                              </Text>
                            )}
                          </Space>
                        </Card>
                      </Col>
                    )
                  })}
                </Row>

                {/* Pagination */}
                {data.pagination && (
                  <div
                    style={{
                      marginTop: '32px',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <Pagination
                      current={data.pagination.page}
                      total={data.pagination.total}
                      pageSize={data.pagination.pagesize}
                      onChange={(page, size) => {
                        setCurrentPage(page)
                        setPageSize(size || 12)
                      }}
                      showSizeChanger
                      showQuickJumper
                      showTotal={(total, range) =>
                        `${range[0]}-${range[1]} của ${total} sản phẩm`
                      }
                      pageSizeOptions={['12', '24', '48', '96']}
                    />
                  </div>
                )}
              </>
            )}
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}

export default ProductsComponent
