import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Zap, Building, Wrench, Users, CheckCircle, Phone, Mail, MapPin } from "lucide-react"

export default function DynamoElemechLanding() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        {/* Background Image */}
        <div className="relative">
          <img
            src="/Gemini_Generated_Image_856psw856psw856p.png"
            alt="Hand holding lightning bolt"
            className="w-full h-auto md:h-screen md:object-cover md:object-center"
          />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
          <div className="absolute left-0 top-0 h-full w-2 bg-accent" />
          <div className="absolute right-0 top-0 h-full w-2 bg-accent" />

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 sm:px-4">
            <div className="flex flex-col items-center space-y-4 sm:space-y-6 md:space-y-8 w-full max-w-full">
              {/* Electrifying DE Logo */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/50 electric-glow shadow-2xl">
                    <div className="relative text-white font-bold text-xl sm:text-2xl md:text-3xl">
                      <span className="text-white">D</span>
                      <span className="text-white mx-1">E</span>
                      <span className="absolute top-0 left-1/2 transform -translate-x-1/2 text-red-500">
                        <svg 
                          className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lightning-bolt" 
                          viewBox="0 0 24 24" 
                          fill="currentColor"
                        >
                          <path d="M13 2L3 14h6l-2 8 10-12h-6l2-8z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <Zap className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-accent animate-bounce" />
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold text-balance text-white px-2" style={{textShadow: '2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000, 0px 2px 0px #000, 0px -2px 0px #000, 2px 0px 0px #000, -2px 0px 0px #000'}}>More Power to You.</h1>

              <div className="flex flex-col items-center space-y-2 w-full">
                <div className="w-full h-0.5 bg-white"></div>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white" style={{textShadow: '2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000, 0px 2px 0px #000, 0px -2px 0px #000, 2px 0px 0px #000, -2px 0px 0px #000'}}>DYNAMO ELEMECH SYSTEM</div>
                <div className="w-full h-0.5 bg-white"></div>
              </div>

              <div className="text-sm sm:text-base md:text-lg lg:text-xl text-white drop-shadow-lg">CIVIL | INTERIOR | MEP PROJECTS</div>

              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-lg">
                Get Started Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Civil Engineering Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-primary">CIVIL ENGINEERING</h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Civil engineering is a professional engineering discipline that deals with the design, construction, and
                maintenance of the physical and naturally built environment, including public works. We are involved
                with the maintenance, design and construction of both natural and physically built environments such as
                infrastructure and buildings.
              </p>
            </div>
            <div className="relative order-1 md:order-2">
              <img
                src="/construction-workers-on-scaffolding-at-sunset.jpg"
                alt="Construction workers on scaffolding"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Powering New India Section */}
      <section className="section-gradient text-white py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative order-1 md:order-1">
              <img
                src="/vintage-lightbulb-glowing-with-electrical-energy.jpg"
                alt="Powering innovation"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="order-2 md:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">POWERING THE NEW INDIA</h2>
              <p className="text-base sm:text-lg text-blue-100 leading-relaxed mb-4 sm:mb-6">
                Dynamic in our approach and experts in our field, we are here to not only provide optimum solutions but
                to build long-lasting relationships. From advanced electrical, mechanical, plumbing, fire fighting to
                top of line civil works, we deliver quality results time after time, thanks to our dedicated and
                highly-skilled professionals who are up to date with best industry practices.
              </p>
              <p className="text-lg sm:text-xl font-semibold text-accent">Are you ready to power up your business?</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-primary">MISSION AND VISION</h2>

              <div className="space-y-6 sm:space-y-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-accent">Mission:</h3>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    To deliver optimum and cost-effective solutions to all our customers by using best quality products,
                    providing impeccable service and delivering value.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-accent">Vision:</h3>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    To become industry leaders in electrical and civil works by achieving technical excellence and
                    delighting our customers consistently. To lead the future responsibly and dynamically.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative order-1 md:order-2">
              <img
                src="/high-voltage-power-transmission-tower-against-blue.jpg"
                alt="Power transmission tower"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative order-1 md:order-1">
              <img
                src="/modern-outdoor-living-space-with-wooden-deck-and-p.jpg"
                alt="Modern outdoor space"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="order-2 md:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-primary">SPECIALISTS & SERVICES</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Badge variant="secondary" className="p-3 sm:p-4 text-center text-sm sm:text-lg">
                  <Building className="w-4 h-4 sm:w-6 sm:h-6 mr-2" />
                  Civil Works
                </Badge>
                <Badge variant="secondary" className="p-3 sm:p-4 text-center text-sm sm:text-lg">
                  <Wrench className="w-4 h-4 sm:w-6 sm:h-6 mr-2" />
                  Interior Works
                </Badge>
                <Badge variant="secondary" className="p-3 sm:p-4 text-center text-sm sm:text-lg">
                  <Zap className="w-4 h-4 sm:w-6 sm:h-6 mr-2" />
                  MEP Works
                </Badge>
                <Badge variant="secondary" className="p-3 sm:p-4 text-center text-sm sm:text-lg">
                  <Users className="w-4 h-4 sm:w-6 sm:h-6 mr-2" />
                  Engineering Solutions
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-primary">WHY US?</h2>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-accent">OUR STRENGTHS</h3>

              <div className="grid gap-3 sm:gap-4">
                {[
                  "High technical expertise",
                  "Cost-effective solutions",
                  "Building lasting relationships",
                  "Trusted brand presence",
                  "On-time delivery",
                  "Dedicated service personnel",
                  "Only high quality products and services",
                  "Personal attention to each customer",
                  "Focused approach",
                ].map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                    <span className="text-sm sm:text-base md:text-lg">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-1 md:order-2">
              <img
                src="/construction-tools-including-blue-hard-hat-hammer-.jpg"
                alt="Construction tools"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-primary">COMPLETED PROJECTS</h2>

          <div className="space-y-12 sm:space-y-16">
            {/* WILP Lab Project */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-primary">WILP LAB</h3>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">B.I.T.S PILANI HYDERABAD CAMPUS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/wilb-lab/Screenshot 2025-09-21 223426.png"
                    alt="WILP Lab project image 1"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/wilb-lab/Screenshot 2025-09-21 223436.png"
                    alt="WILP Lab project image 2"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 md:col-span-1">
                  <img
                    src="/wilb-lab/Screenshot 2025-09-21 223444.png"
                    alt="WILP Lab project image 3"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
              </div>
            </div>

            {/* Winturnel Lab Project */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-primary">WINTURNEL LAB</h3>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">BITS PILANI HYDERABAD CAMPUS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/winturnel/Screenshot 2025-09-21 223539.png"
                    alt="Winturnel Lab project image 1"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/winturnel/Screenshot 2025-09-21 223549.png"
                    alt="Winturnel Lab project image 2"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 md:col-span-1">
                  <img
                    src="/winturnel/Screenshot 2025-09-21 223558.png"
                    alt="Winturnel Lab project image 3"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
              </div>
            </div>

            {/* NXT Wave Project */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-primary">NXT WAVE PROJECT</h3>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">KAPIL KAVURI HUB HYDERABAD</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/nxt-wave/Screenshot 2025-09-21 223636.png"
                    alt="NXT Wave project image 1"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/nxt-wave/Screenshot 2025-09-21 223646.png"
                    alt="NXT Wave project image 2"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 md:col-span-1">
                  <img
                    src="/nxt-wave/Screenshot 2025-09-21 223657.png"
                    alt="NXT Wave project image 3"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
              </div>
            </div>

            {/* Roads and Car Parking Project */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-primary">ROADS AND CAR PARKING</h3>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">BITS PILANI HYDERABAD CAMPUS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/road/Screenshot 2025-09-21 223732.png"
                    alt="Roads and Car Parking project image 1"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src="/road/Screenshot 2025-09-21 223740.png"
                    alt="Roads and Car Parking project image 2"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
                <div className="relative h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 md:col-span-1">
                  <img
                    src="/road/Screenshot 2025-09-21 223749.png"
                    alt="Roads and Car Parking project image 3"
                    className="w-full h-full object-cover project-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-gradient text-white py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">GET IN TOUCH</h2>
              <p className="text-base sm:text-lg text-blue-100 mb-6 sm:mb-8 leading-relaxed">
                We will be delighted to hear from you and discuss your requirements at the below number or e-mail
                address. Or you could simply walk into our office on any weekday – this way you will also get a chance
                to look at our workspace and see our dynamism in action.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm sm:text-base">Phone</p>
                    <p className="text-blue-100 text-sm sm:text-base">+91 96421 99968, 9908632242</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm sm:text-base">Email</p>
                    <p className="text-blue-100 text-sm sm:text-base">dynamoelemechsystem@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm sm:text-base">Address</p>
                    <p className="text-blue-100 text-sm sm:text-base">
                      Plot No 108, Gayatrinagar, Dammaiguda,
                      <br />
                      Hyderabad- 500 032, Telangana.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 order-1 md:order-2">
              <CardHeader>
                <CardTitle className="text-white text-lg sm:text-xl">Send us a message</CardTitle>
                <CardDescription className="text-blue-100 text-sm sm:text-base">
                  Fill out the form below and we'll get back to you soon.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <Input
                    placeholder="First Name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                  />
                  <Input
                    placeholder="Last Name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                  />
                </div>
                <Input
                  placeholder="Email"
                  type="email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                />
                <Input
                  placeholder="Phone Number"
                  type="tel"
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                />
                <Input
                  placeholder="Project Type (Civil/Interior/MEP)"
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                />
                <Textarea
                  placeholder="Tell us about your project requirements..."
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm sm:text-base"
                />
                <Button className="w-full bg-accent hover:bg-accent/90 text-white text-sm sm:text-base">Send Message</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white py-6 sm:py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center">
              <div className="text-primary font-bold text-sm sm:text-lg">DE</div>
            </div>
            <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold mb-2">DYNAMO ELEMECH SYSTEM</h3>
          <p className="text-blue-200 mb-2 text-sm sm:text-base">CIVIL | INTERIOR | MEP PROJECTS</p>
          <p className="text-accent font-semibold text-sm sm:text-base">More Power to You.</p>
          <p className="text-xs sm:text-sm text-blue-300 mt-3 sm:mt-4">SANTHOSH JOY AND NARASIMHA PRASAD</p>
        </div>
      </footer>
    </div>
  )
}
