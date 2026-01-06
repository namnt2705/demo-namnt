import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export function Services() {
  const services = [
    {
      title: "Gói Cơ bản",
      price: "5.000.000đ",
      description: "Phù hợp cho cá nhân và doanh nghiệp nhỏ",
      features: ["Website 5 trang", "Thiết kế responsive", "Tối ưu SEO cơ bản", "Hỗ trợ 1 tháng", "Tên miền miễn phí"],
      popular: false,
    },
    {
      title: "Gói Chuyên nghiệp",
      price: "12.000.000đ",
      description: "Lựa chọn tốt nhất cho doanh nghiệp",
      features: [
        "Website không giới hạn trang",
        "Thiết kế tùy chỉnh",
        "Tối ưu SEO nâng cao",
        "Tích hợp CMS",
        "Hỗ trợ 3 tháng",
        "Tên miền + Hosting 1 năm",
      ],
      popular: true,
    },
    {
      title: "Gói Doanh nghiệp",
      price: "25.000.000đ",
      description: "Giải pháp toàn diện cho doanh nghiệp lớn",
      features: [
        "Website phức tạp",
        "Thiết kế độc quyền",
        "Tối ưu hiệu suất cao",
        "Tích hợp API & Database",
        "Bảo mật nâng cao",
        "Hỗ trợ 6 tháng",
        "Tư vấn chiến lược",
      ],
      popular: false,
    },
  ]

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground text-balance">Dịch vụ & Bảng giá</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Chọn gói dịch vụ phù hợp với nhu cầu của bạn. Tất cả các gói đều bao gồm thiết kế chuyên nghiệp và hỗ trợ
            tận tình.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`p-8 relative hover:shadow-xl transition-all duration-300 ${
                service.popular ? "border-2 border-primary shadow-lg scale-105" : "border-border"
              }`}
            >
              {service.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Phổ biến nhất
                </Badge>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 text-card-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">{service.description}</p>
                <div className="text-4xl font-bold text-primary mb-1">{service.price}</div>
                <p className="text-sm text-muted-foreground">một lần</p>
              </div>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
