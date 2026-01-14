import { Globe, Search, Building, Smartphone } from "lucide-react";

function Services() {
  const items = [
    { title: "Web Application", bg: "#cfcfcf", color: "#9138bd", icon: <Globe size={24} /> },
    { title: "SEO", bg: "#d0d1ce", color: "#27e44a", icon: <Search size={24} /> },
    { title: "AR/VR Solutions", bg: "#d2d2d2", color: "#355aed", icon: <Building size={24} /> },
    { title: "Mobile Applications", bg: "#d8d8d8", color: "#c26e31", icon: <Smartphone size={24} /> }
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="row g-4">
          {items.map((item, i) => (
            <div key={i} className="service-card col-xl-3 col-lg-3 col-md-6 col-sm-12">
              <div className="d-flex align-items-center gap-3 p-4 rounded-4 h-100 bg-white shadow-sm">

                {/* Icon Box */}
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                  style={{
                    width: 56,
                    height: 56,
                    background: item.bg,
                    color: item.color 
                  }}
                >
                  {item.icon}
                </div>

                {/* Text */}
                <div>
                  <h6 className="fw-semibold mb-1">{item.title}</h6>
                  <p className="text-muted small mb-0">
                    Lorem Ipsum is simply
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;