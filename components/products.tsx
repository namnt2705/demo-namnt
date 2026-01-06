import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"

export function Products() {
  const products = [
    {
      name: "Template Website Doanh nghiệp",
      price: "2.500.000đ",
      image: "/modern-business-website-template.png",
      rating: 4.8,
      reviews: 124,
      description: "Template website chuyên nghiệp cho doanh nghiệp, dễ tùy chỉnh",
      badge: "Bán chạy",
    },
    {
      name: "Template Landing Page",
      price: "1.500.000đ",
      image: "/landing-page-template-design.jpg",
      rating: 4.9,
      reviews: 89,
      description: "Landing page tối ưu chuyển đổi, responsive hoàn hảo",
      badge: "Mới",
    },
    {
      name: "Template E-commerce",
      price: "3.500.000đ",
      image: "/ecommerce-website-template.png",
      rating: 4.7,
      reviews: 156,
      description: "Giải pháp bán hàng online hoàn chỉnh với giỏ hàng",
      badge: null,
    },
    {
      name: "Template Blog & Portfolio",
      price: "1.800.000đ",
      image: "/blog-portfolio-template.jpg",
      rating: 4.9,
      reviews: 203,
      description: "Template đẹp mắt cho blog cá nhân và portfolio",
      badge: "Yêu thích",
    },
  ]

  return (
    <section id="products" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground text-balance">Sản phẩm nổi bật</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Khám phá bộ sưu tập template website chất lượng cao, được thiết kế chuyên nghiệp và dễ dàng tùy chỉnh theo
            nhu cầu của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-border group"
            >
              <div className="relative overflow-hidden">
                {product.badge && (
                  <Badge className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground">{product.badge}</Badge>
                )}
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews} đánh giá)</span>
                </div>

                <h3 className="text-lg font-semibold mb-2 text-card-foreground text-balance">{product.name}</h3>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed text-pretty">{product.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Mua ngay
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
