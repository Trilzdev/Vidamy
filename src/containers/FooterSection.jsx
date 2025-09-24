import { BsGithub } from "react-icons/bs"

function FooterSection() {
    return (
        <footer>
            <section className=" bg-neutral-900 py-16">
                <div className="mx-24 flex justify-between items-center h-full gap-4 gap-y-16 flex-wrap">
                    <div className="text-neutral-300 text-lg pr-64 p-8 bg-neutral-800">
                        <p className="text-2xl mb-2">Stay Connected</p>
                        <p className="text-neutral-400">Sign-up to recieve tutorials and news. <br />You can unsubscribe at any time.</p>
                        <div className="mt-4">
                            <input className="border-2 bg-neutral-600 placeholder:text-neutral-800 rounded-sm border-neutral-800 p-2 px-5 focus:outline-0 " type="email" placeholder="Enter your email address" />
                            <button className="bg-[#e8f058] ml-2 rounded-sm text-neutral-700 p-2 px-5 font-lato font-semibold">Subscribe</button>
                        </div>
                    </div>
                    <div>
                        <p className="text-neutral-300 text-xl">Product</p>
                        <ul className="text-neutral-400 mt-2">
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Features</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Pricing</li> 
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Integrations</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">API</li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-neutral-300 text-xl">Legal</p>
                        <ul className="text-neutral-400 mt-2">
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Terms of Service</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Privacy Policy</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Cookie Policy</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Security</li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-neutral-300 text-xl">Company</p>
                        <ul className="text-neutral-400 mt-2">
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">About Us</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Careers</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Press</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Contact Us</li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-neutral-300 text-xl">Follow Us</p>
                        <ul className="text-neutral-400 mt-2">
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Facebook</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Twitter</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">Instagram</li>
                            <li className="mb-1 hover:text-neutral-200 cursor-pointer">LinkedIn</li>
                        </ul>
                    </div>
                </div>
            </section>
            <section className="bg-black flex justify-between items-center text-neutral-600 text-center py-4 px-24">
                <p className="text-sm">©2025 Vidamy. All rights reserved.</p>
                <p className="text-sm flex gap-x-2 hover:underline cursor-pointer">Made with ❤️ by Your Trilz<BsGithub className="text-neutral-600 inline-block"/></p>
            </section>
        </footer>
    )
}

export default FooterSection