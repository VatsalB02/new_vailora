
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Pricing() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<section className="section-pricing-1 pt-130 pb-150">
						<div className="container">
							<div className="row">
								<div className="col-lg-8 mx-lg-auto mb-8">
									<div className="text-center">
										<Link href="/#" className="btn btn-gradient d-inline-block text-uppercase">
											Our Pricing
										</Link>
										<h3 className="ds-3 mt-3 mb-4 text-dark">
											Flexible <span className="text-300">Investment Plans for</span> Scalable Growth
										</h3>
										<p className="text-300 fs-5 mb-0">
											Transparent pricing models tailored to your business stage, ensuring enterprise-grade quality <br />
											and maximum ROI.
										</p>
									</div>
								</div>
							</div>

							<div className="pricing-services-list mt-5">
								{/* Service 1: Web Development (Image Left, Content Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-1.png" alt="Web Development" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 ps-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Digital Presence</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">Web Development</h3>
										<p className="text-300 fs-5 mb-5">
											We craft responsive, high-performance websites that capture your brand's essence and convert visitors into customers.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Discovery</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">Design</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Build</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">Launch</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Custom Frontend Design</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">CMS Integration</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">SEO Optimization</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Performance Tuning</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

								{/* Service 2: App Development (Content Left, Image Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-2.png" alt="App Development" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 order-lg-1 pe-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Mobile First</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">App Development</h3>
										<p className="text-300 fs-5 mb-5">
											Engaging, intuitive mobile experiences for iOS and Android. Seamlessly connecting your business with users on the go.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Strategy</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">UX/UI</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Code</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">Deploy</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Native & Cross-Platform</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">User-Centric UI/UX</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">App Store Deployment</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Post-Launch Support</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

								{/* Service 3: Software Development (Image Left, Content Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-3.png" alt="Software Development" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 ps-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Enterprise Grade</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">Software Solutions</h3>
										<p className="text-300 fs-5 mb-5">
											Robust, scalable software solutions tailored to complex business processes. Driving efficiency and innovation.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Analysis</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">Architecture</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Dev</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">QA</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">ERP & CRM Systems</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">SaaS Product Dev</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">API Development</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Legacy Modernization</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

								{/* Service 4: AI Solutions (Content Left, Image Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-4.png" alt="AI Solutions" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 order-lg-1 pe-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Future Ready</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">AI Solutions</h3>
										<p className="text-300 fs-5 mb-5">
											Harness the power of Artificial Intelligence to automate tasks, gain insights, and revolutionize your business operations.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Data Prep</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">Training</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Testing</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">Integrate</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Machine Learning</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Data Analytics</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">NLP & Chatbots</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Process Automation</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

								{/* Service 5: Cloud Infrastructure (Image Left, Content Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-5.png" alt="Cloud Infrastructure" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 ps-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Scalable & Secure</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">Cloud Infrastructure</h3>
										<p className="text-300 fs-5 mb-5">
											Secure, scalable, and cost-effective cloud solutions. Modernizing your infrastructure for the digital age.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Audit</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">Plan</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Migrate</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">Optimize</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Cloud Migration</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">DevOps & CI/CD</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Serverless Arch</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Security Audits</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

								{/* Service 6: Consulting (Content Left, Image Right) */}
								<div className="row align-items-center mb-10 pricing-card-big">
									<div className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
										<div className="card-image rounded-4 overflow-hidden position-relative" style={{ height: '400px' }}>
											<img src="/assets/imgs/work/img-1.png" alt="Consulting" className="w-100 h-100 object-fit-cover" />
											<div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
										</div>
									</div>
									<div className="col-lg-6 order-lg-1 pe-lg-8">
										<span className="text-uppercase fs-7 text-primary-1 fw-bold mb-2 d-block">Strategic Growth</span>
										<h3 className="ds-4 fw-medium text-dark mb-4">IT Consulting</h3>
										<p className="text-300 fs-5 mb-5">
											Expert guidance to navigate the complex technology landscape. We help you make informed decisions for sustainable growth.
										</p>
										
										<div className="mb-6 p-4 rounded-3 border border-200 bg-light">
											<span className="fw-bold text-dark d-block mb-3 fs-5">How We Work:</span>
											<div className="d-flex align-items-center text-500 fs-6 flex-wrap">
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">01</span>
													<span className="ms-2">Assess</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">02</span>
													<span className="ms-2">Ideate</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">03</span>
													<span className="ms-2">Roadmap</span>
												</div>
												<i className="ri-arrow-right-line mx-3 text-300 d-none d-md-block" />
												<div className="d-flex align-items-center mb-2">
													<span className="badge bg-white text-primary-1 border border-200">04</span>
													<span className="ms-2">Execute</span>
												</div>
											</div>
										</div>

										<div className="row mb-5">
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Digital Transform</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Tech Stack A.</span></li>
												</ul>
											</div>
											<div className="col-md-6">
												<ul className="list-unstyled">
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Product Roadmap</span></li>
													<li className="mb-2 d-flex align-items-start"><i className="ri-checkbox-circle-fill text-primary-1 me-2 mt-1"></i><span className="text-300">Staff Augmentation</span></li>
												</ul>
											</div>
										</div>
										<Link href="/contact" className="btn btn-primary">
											Get Quote <i className="ri-arrow-right-up-line" />
										</Link>
									</div>
								</div>

							</div>

							<div className="row mt-8">
								<div className="col-lg-6  mx-md-auto text-center">
									<h2 className="text-300 mb-8">
										Common Questions
									</h2>
									<div className="accordion">
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseSevent">
													<p className="fs-5 mb-0 text-dark">What industries do you specialize in?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseSevent" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													We specialize in FinTech, Healthcare, Logistics, and E-commerce. However, our agile methodologies allow us to adapt to various industry requirements effectively.
												</p>
											</div>
										</div>
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseEight">
													<p className="fs-5 mb-0 text-dark">Do you provide post-launch support?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseEight" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													You may also realize cost savings from your energy efficient choices in your custom home. Federal tax credits for some green materials can allow you to deduct as much.
												</p>
											</div>
										</div>
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseNine">
													<p className="fs-5 mb-0 text-dark">What is your engagement model?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseNine" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													You may also realize cost savings from your energy efficient choices in your custom home. Federal tax credits for some green materials can allow you to deduct as much.
												</p>
											</div>
										</div>
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseTen">
													<p className="fs-5 mb-0 text-dark">How long does it take to see results?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseTen" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													Typically, an MVP can be delivered in 3-4 months, while larger enterprise systems vary. We provide a detailed timeline during the initial discovery phase.
												</p>
											</div>
										</div>
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseEleven">
													<p className="fs-5 mb-0 text-dark">Are your solutions secure and compliant?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseEleven" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													Absolutely. We adhere to industry best practices including GDPR, HIPAA, and SOC2 compliance to ensure your data and intellectual property are fully protected.
												</p>
											</div>
										</div>
										<div className="mb-3 card border-2 rounded-4">
											<div className="card-header p-0 border-0">
												<Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="/#collapseTwelve">
													<p className="fs-5 mb-0 text-dark">Do you work with businesses in my industry?</p>
													<span className="ms-auto arrow me-2 icon-shape">
														<i className="ri-add-line" />
													</span>
												</Link>
											</div>
											<div id="collapseTwelve" className="collapse" data-bs-parent=".accordion">
												<p className="px-4 pt-0 text-start card-body">
													Yes, we work with startups, SMEs, and large enterprises across various sectors. Our team is experienced in understanding unique business challenges and delivering tailored solutions.
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>
					{/*Static 1*/}
					<div className="section-static-1 position-relative overflow-hidden z-0 py-8 bg-6">
						<div className="container">
							<div className="inner">
								<div className="row align-items-center justify-content-between">
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">12</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Years of</p>
													<p className="fs-5 mb-0 fw-bold">Excellence</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">250</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Projects</p>
													<p className="fs-5 mb-0 fw-bold">Delivered</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">680</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Global</p>
													<p className="fs-5 mb-0 fw-bold">Partners</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">18</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Awards</p>
													<p className="fs-5 mb-0 fw-bold">Received</p>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/* Contact 1*/}
					<section id="contact" className="section-contact-1 bg-900 position-relative pt-150 pb-lg-250 pb-150 overflow-hidden">
						<div className="container position-relative z-1">
							<h3 className="ds-3 mt-3 mb-3 text-primary-1">Get in touch</h3>
							<span className="fs-5 fw-medium text-200">
								We are always ready to take on new challenges and collaborate with innovative partners. If you
								<br />
								have a project in mind or just want to chat about technology, feel free to reach out!
							</span>
							<div className="row mt-8">
								<div className="col-lg-4 d-flex flex-column">
									<div className="d-flex align-items-center mb-4 position-relative d-inline-flex">
										<div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
											<i className="ri-phone-fill text-primary-1 fs-26" />
										</div>
										<div className="ps-3">
											<span className="text-400 fs-5">Phone Number</span>
											<h6 className="mb-0">+1-234-567-8901</h6>
										</div>
										<Link href="/tel:+1-234-567-8901" className="position-absolute top-0 start-0 w-100 h-100" />
									</div>
									<div className="d-flex align-items-center mb-4 position-relative d-inline-flex">
										<div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
											<i className="ri-mail-fill text-primary-1 fs-26" />
										</div>
										<div className="ps-3">
											<span className="text-400 fs-5">Email</span>
											<h6 className="mb-0">contact@novatech.com</h6>
										</div>
										<Link href="/mailto:someone@example.com" className="position-absolute top-0 start-0 w-100 h-100" />
									</div>
									<div className="d-flex align-items-center mb-4 position-relative d-inline-flex">
										<div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
											<i className="ri-skype-fill text-primary-1 fs-26" />
										</div>
										<div className="ps-3">
											<span className="text-400 fs-5">Skype</span>
											<h6 className="mb-0">NovaTechSolutions</h6>
										</div>
										<Link href="/skype:SKYPENAME?add" className="position-absolute top-0 start-0 w-100 h-100" />
									</div>
									<div className="d-flex align-items-center mb-4 position-relative d-inline-flex">
										<div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
											<i className="ri-map-2-fill text-primary-1 fs-26" />
										</div>
										<div className="ps-3">
											<span className="text-400 fs-5">Address</span>
											<h6 className="mb-0">0811 Erdman Prairie, Joaville CA</h6>
										</div>
										<Link href="/https://maps.google.com/maps?q=1st+avenue,New+York" className="position-absolute top-0 start-0 w-100 h-100" />
									</div>
								</div>
								<div className="col-lg-7 offset-lg-1 ps-lg-0 pt-5 pt-lg-0">
									<div className="position-relative">
										<div className="position-relative z-2">
											<h3>Leave a messge</h3>
											<form action="#">
												<div className="row mt-3">
													<div className="col-md-6 ">
														<label className="mb-1 mt-3 text-dark" htmlFor="name">Your name <span className="text-primary-1">*</span></label>
														<input type="text" className="form-control border rounded-3" id="name" name="name" placeholder="John Doe" aria-label="username" />
													</div>
													<div className="col-md-6">
														<label className="mb-1 mt-3 text-dark" htmlFor="email">Email address <span className="text-primary-1">*</span></label>
														<input type="text" className="form-control border rounded-3" id="email" name="email" placeholder="contact.john@gmail.com" aria-label="email" />
													</div>
													<div className="col-md-6">
														<label className="mb-1 mt-3 text-dark" htmlFor="phone">Your phone <span className="text-primary-1">*</span></label>
														<input type="text" className="form-control border rounded-3" id="phone" name="phone" placeholder="+01 234 567 89" aria-label="phone" />
													</div>
													<div className="col-md-6">
														<label className="mb-1 mt-3 text-dark" htmlFor="subject">Subject <span className="text-primary-1">*</span></label>
														<input type="text" className="form-control border rounded-3" id="subject" name="subject" placeholder="I want to contact for...." aria-label="subject" />
													</div>
													<div className="col-12">
														<label className="mb-1 mt-3 text-dark" htmlFor="message">Message <span className="text-primary-1">*</span></label>
														<textarea className="form-control border rounded-3 pb-10" id="message" name="message" placeholder="Your message here...." aria-label="With textarea" />
													</div>
													<div className="col-12">
														<button type="submit" className="btn btn-gradient mt-3">
															Send Message
															<i className="ri-arrow-right-up-line" />
														</button>
													</div>
												</div>
											</form>
										</div>
										<div className="z-0 bg-primary-dark rectangle-bg z-1 rounded-3" />
									</div>
								</div>
							</div>
						</div>
						<div className="scroll-move-right position-absolute bottom-0 start-50 translate-middle-x bg-900 overflow-hidden">
							<div className="wow img-custom-anim-top">
								<h3 className="stroke fs-280 text-900 mb-0 lh-1">NovaTech</h3>
							</div>
						</div>
					</section>
				</div>

			</Layout>
		</>
	)
}