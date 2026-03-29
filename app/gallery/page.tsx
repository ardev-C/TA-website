import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Gallery | Team Arion',
  description: 'The Team Arion Archive - Media Vault',
};

export default function GalleryPage() {
  return (
    <div className="pt-24 min-h-screen bg-background text-on-background font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* Cinematic Hero Header */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface z-10"></div>
          <img 
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
            alt="dramatic wide shot of a formula student race car on a coastal track during sunset with high contrast shadows" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoD_npfZwY-EUEsDV_HnXUj_hmU3z8w_G4pO2AOPBGioE9AxJg2ywgKpSXDSoFpXzRj9YxJ_-bigRpMCnnGtXDtkCu7p3C3Iom7PKimyqXfp_3G1xIds8VVc71OhqUBrNaMJqcmLUHBsygNqh-cZT26OcushYp_LN_pqtiqqhdb1AgdbmJQIIu5kx1qJEuGErs464RkbVWeol0BwnAxa3RZKAzhyD07t6Ple71v41FCPWLQi0ZZonK7JIR_Lf5pI7vF0kKKSy9R6u3"
          />
        </div>
        <div className="relative z-20 text-center px-6 mt-12">
          <span className="font-body text-primary tracking-[0.4em] uppercase text-[10px] mb-4 block [text-shadow:0_0_10px_rgba(11,234,224,0.3)]">
            OFFICIAL MEDIA REPOSITORY v4.0
          </span>
          <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter text-white leading-none">
            THE ARION <br/> <span className="text-primary [text-shadow:0_0_20px_rgba(11,234,224,0.4)]">ARCHIVE</span>
          </h1>
        </div>
      </section>

      {/* Dynamic Featured Categories */}
      <section className="max-w-[1920px] mx-auto px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ARION IN ACTION - LARGE HERO CARD */}
          <div className="lg:col-span-8 group relative aspect-video lg:aspect-auto h-full min-h-[500px] border border-primary/20 overflow-hidden bg-surface-container-lowest">
            {/* Background Visual Tech Elements */}
            <div className="absolute inset-0 opacity-20 z-0 bg-[radial-gradient(circle_at_2px_2px,rgba(11,234,224,0.15)_1px,transparent_0)] bg-[length:40px_40px]"></div>
            <div className="absolute top-4 left-4 font-body font-mono text-[10px] text-primary/60 z-10 flex flex-col">
              <span>LAT: 28.6139° N</span>
              <span>LONG: 77.2090° E</span>
            </div>
            <img 
              className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700" 
              alt="low angle high speed photo of a race car cornering with visible heat haze and tire smoke technical aesthetic" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWedCVz3ukwrkWxyxUV1Pby_6siWYbGtKQoVpk-0II6YCQzxPSf9Gg7wUimD0vW_DrutVcWZqxcCgn2T2VKY-wN-gSj4bfKKzjJtMFk1Q-Gxgulcla-hk5NsiStIZI7n4aUwNlVwY8fhF-94peH8YXJfe2uuJvf9EumW4sXAkc47lbJltqsRSC54UpMZV1baYRLdVhvpRczNd4LVXFpoLHId3xF0zh1uWEQUfRRI-h8j8WMg6BbT5GU2VVhgLHOFKQn2GXbUz7jM8w"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08100f] via-[#08100f]/40 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-4 mb-2">
                <span className="w-12 h-[1px] bg-primary"></span>
                <span className="font-body text-primary uppercase tracking-widest text-xs">FEATURED COLLECTION</span>
              </div>
              <h2 className="font-display font-black text-5xl uppercase tracking-tighter mb-4 text-white">ARION IN ACTION</h2>
              <p className="font-body text-white/70 max-w-md text-sm leading-relaxed mb-6">
                Raw power meets precision engineering. Capturing every millisecond of our on-track development and performance validation.
              </p>
              <button className="flex items-center gap-3 group/btn hover:text-white text-primary transition-colors">
                <span className="font-display font-bold uppercase tracking-tight">EXPLORE REELS</span>
                <span className="material-symbols-outlined group-hover/btn:translate-x-2 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* SECONDARY CARDS */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* FORMULA BHARAT 2026 */}
            <div className="flex-1 group relative border border-primary/20 overflow-hidden bg-surface-container">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" 
                alt="cinematic close up of engineering team working on an open wheel race car chassis in a garage with neon lighting" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjmLGAQBFg84bt0e89bAIMeh_JllPTXJz_GESEEIHaDeR0f0AR9UcAcb6ECz0385PPuS8Hk9F5WTpvDMTeDTd8rBzNouQZwyTOy9xB_Kg62ISFClUF_oEBvfEZ12DSOIF2FqPqIfzzsRT5CqPP28cXfSNfQONDxSA07gOPNgZ4t_sfDlD6gaJ5rdL4ulNZpuVHFUJ4MOZUvzWqfrO2VYiyHPmmaugnKdG6MwqMK07ugjr5Q0hDP5MNFAYCW2TIIh9j6MrLGz47vz8H"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08100f] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-white mb-1">FORMULA BHARAT 2026</h3>
                <span className="font-body text-xs text-primary/80 uppercase tracking-widest">ROAD TO COIMBATORE</span>
              </div>
            </div>

            {/* SPONSOR X ARION */}
            <div className="flex-1 group relative border border-primary/20 overflow-hidden bg-surface-container">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" 
                alt="professional automotive photography of race car components with brand logos clearly visible in sleek lighting" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt-l34V33W_K2hu4lCedO0v16BdSU-4pOTJFsRgrDmJ6f7CfJy9np3fmCLMTtjx12uoG8S3mWmwE1bXcb_AWucCuxPJY2dNPYNM6FgOd1UBaHlNaiwPkfGvKsInw6Of28slFG4JqMCybe4Tp-tn9IlhH6bWRjM6inzdfwFqmN7Ev0YIvEWbj3ma1LSZzgQXSxp9znVKEc-awpbUibWMsuJ_KnUJ8dLr4YSMwOglNvK8ZGIKkNqQPoVh-WSrv36VHZep2CSmUDYLxVv"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08100f] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-white mb-1">SPONSOR X ARION</h3>
                <span className="font-body text-xs text-primary/80 uppercase tracking-widest">PARTNERSHIP ARCHIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE ARCHIVE STATS */}
      <section className="max-w-[1920px] mx-auto px-6 md:px-12 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-primary/20 bg-surface-container-low/50">
          <div className="p-8 border-r border-[#131313] flex flex-col backdrop-blur-sm">
            <span className="font-display font-black text-3xl md:text-4xl text-white [text-shadow:0_0_15px_rgba(255,255,255,0.3)]">12K+</span>
            <span className="font-body text-[10px] tracking-widest uppercase text-white/50 mt-2">RAW CAPTURES</span>
            <div className="w-8 h-[2px] bg-primary mt-4"></div>
          </div>
          <div className="p-8 border-r border-[#131313] flex flex-col backdrop-blur-sm">
            <span className="font-display font-black text-3xl md:text-4xl text-white [text-shadow:0_0_15px_rgba(255,255,255,0.3)]">05</span>
            <span className="font-body text-[10px] tracking-widest uppercase text-white/50 mt-2">RACETRACKS</span>
            <div className="w-8 h-[2px] bg-primary mt-4"></div>
          </div>
          <div className="p-8 border-r border-[#131313] flex flex-col backdrop-blur-sm">
            <span className="font-display font-black text-3xl md:text-4xl text-white [text-shadow:0_0_15px_rgba(255,255,255,0.3)]">48</span>
            <span className="font-body text-[10px] tracking-widest uppercase text-white/50 mt-2">TEAM MEMBERS</span>
            <div className="w-8 h-[2px] bg-primary mt-4"></div>
          </div>
          <div className="p-8 flex flex-col backdrop-blur-sm">
            <span className="font-display font-black text-3xl md:text-4xl text-white [text-shadow:0_0_15px_rgba(255,255,255,0.3)]">150+ GB</span>
            <span className="font-body text-[10px] tracking-widest uppercase text-white/50 mt-2">ARCHIVE SIZE</span>
            <div className="w-8 h-[2px] bg-primary mt-4"></div>
          </div>
        </div>
      </section>

      {/* MEDIA VAULT & FILTERS */}
      <section className="max-w-[1920px] mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="font-display font-black text-4xl uppercase tracking-tighter text-white">MEDIA VAULT</h2>
            <p className="font-body text-primary text-sm uppercase tracking-[0.2em] mt-2">FILTERING ENGINE v1.2</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-6 py-2 font-display font-bold text-xs uppercase tracking-widest border border-primary text-black bg-primary">ALL</button>
            <button className="px-6 py-2 font-display font-bold text-xs uppercase tracking-widest border border-white/20 text-white/70 hover:border-primary/50 hover:text-white transition-colors">STILLS</button>
            <button className="px-6 py-2 font-display font-bold text-xs uppercase tracking-widest border border-white/20 text-white/70 hover:border-primary/50 hover:text-white transition-colors">TELEMETRY</button>
            <button className="px-6 py-2 font-display font-bold text-xs uppercase tracking-widest border border-white/20 text-white/70 hover:border-primary/50 hover:text-white transition-colors">ON-BOARD</button>
            <button className="px-6 py-2 font-display font-bold text-xs uppercase tracking-widest border border-white/20 text-white/70 hover:border-primary/50 hover:text-white transition-colors">CINEMATICS</button>
          </div>
        </div>

        {/* Bento Grid Gallery Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="close up macro shot of formula student steering wheel with digital display and toggle switches" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfj1B5Bw1GV11sN9CcbUR3nCl5UmZLyHrxEfEXtfktiprVjwOCF5NlrAuM42gSKz1zfMPawr02u6DN9MzzCp-cD5Y6sMeqNVCWnaNJSZxv3DF7k3ZFQHlJ5VDDmOxfsL5L4CRhh_EbD7J1Fi9IJpPSnXXMCVhQHGPuiBxhT1tLJqluyPOohhftEnyUI7bWLusr_ySI-9gFGE10dB2AVW81BlEkcOhelS4CM2eMYlNB601yY4PWSPGIS3oedikQ2p4Drs1jKOTxHRb2"
            />
          </div>
          <div className="aspect-[2/1] lg:col-span-2 bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="panning shot of a silver race car speeding on an asphalt track during overcast day" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbtpjlBiktlDznFAKtzV90om757TBQZerlR-kANYA8XQeHpxui8bsY55hNU6Fb0Kl7JG1LL7d4fPDeHJ6qx8s2lbZDgO3HHXcXHy3YOwrP1WgG0RNdqA-QVVR2y-jpX-srNxNCM38_zHu0p1Sumnu_4oUcfnHDLW0k_iFt3BzRdV9uOYNF5kdicUzaWGbzC8_LkqRCqV9Gt-dhZ5UDllYkNmJp53izOIVKpkM4bHuacqpYfeGI3JcwqfLKPPL8OcEXR4c7_vkXTHns"
            />
          </div>
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="close up of racing tire with dramatic lighting showing carbon fiber textures and heat wear" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq_DsB78XZcc8jiNCx_GoJabRysKVQGyMd_8bUaaReqftysN-LYdyWbDRKDz6REq9zp7HOrwnBacQ1DKF-SI6znxtMbZC2duSSIAhQ_NX4632IU5VMFa22eSZuXB0LXIJUDtkRF0eM-N0PbyvFAPywehBRRqSQAEHv4vuCbB11Otql8BLJp4-z_QP-v7-A35z8bYKPwO9Xhq4XKMcTwHOD_GVDaN8wGgY6Ex9qjzr860w8E9UAR9_gFc1FtWlTKtbsAzMB9kO2lcWA"
            />
          </div>
          
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="engineer looking at data screens in a darkened pit garage with teal and orange reflections" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHenl7wOJUYF9RvyLl4tyH0qOq_1JVq1bYkonl2Eh9dSiZ0WhtDZ0Ba8oYY6ioO58nliM1clOgVquxBQ_k89HMPp19_ugacqv7m-IB096-nPKIHY-o_7EhnQPHL4HPWldtTA0gm8fmYnpGWduDKYkodc-MRxw8r9OItoK1JFEpCubQN2J8YEqmx5ifLlrn9Z-R4rhz4X537IBNdbxgsYy2zrClPBJccgJc12w6h1CQUHgEhYxDwNAXhSDKc20ivysZFv8gvY462VcD"
            />
          </div>
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="aerial view of racing pits with team members organized around a race car" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwol9dflaT16TIBtXEWVxluzmx_95qwK2-SfJChdkVc3PxnluSteuUuLLDrYDX_3lcYUhM6PRKItOH7EFkMLbtbU5qzdZ9Cz8BQLExwny_UOF5Hv1LDE__Zct9UtF_op1CBHkal0SIb605VnVhTWKWs8BYQ5TAJllvc6qweOGQ1OfzhCBq7Ej6R62ybveIxIlvcNNZbImxH4xMcYUe75rMXbUKV--vOzNkJ-JG4Aq0gAMQVLySGB0OPoUHeoQZ_0r_cu_dRzSgOs0n"
            />
          </div>
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="black and white artistic shot of a car's aerodynamic curves and wings" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbA4bzs0hgNjRazFzf_vF87BIZ2HHPHJNjbE6RUvxdf_eFlwfL4cjFyr7NG6qCkJ3qd0njCpTahdBRy6LLaaS0GdiBvZueMX0USaqHp_vNpA2KIloYtnwMKseij5h1Pvi7J2mp5yIHDKbQ-9uYw7a-6YRu-8EF3zMnrSKw8wtjs3JxLaz-TH6tM-rBR2l5ErUYrHG3LBeY7RAeWa5mxYNfV0pJP1C33_th2tRYsRZMFtIbX5oSB8kccIdN6EZC0e-eaHLu2OYftgyS"
            />
          </div>
          <div className="aspect-square bg-[#131313] overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              alt="close up of suspension components and gold plated connectors on a race car" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0r-61jT7f0YxJYtfm5NCQ4lL-fw8DeynyIpf0TVgkmARoCOKmQM4c2rQOM5DPcT56q4wHEL0qAzByCsCKQsVCuFq5I03emy9uobSEh0ni22Jkp8pZvnfiemXHNlSfvEWkS3gcNCYAM1xNCCTAujN0ye0hckh3NDycZ5l-SbCtbreGZwmHz9AJ6T4ewmBwZ7eUhgsbfgwc3ilpjP8ECcQdvNH1Pss94Qwbu5OdtgafPDI08YQ9_BzBHndgG6l8wDqukxsEgGfM67N_"
            />
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <button className="group flex flex-col items-center gap-2">
            <span className="font-display font-bold uppercase tracking-[0.3em] text-xs text-white/50 group-hover:text-primary transition-colors">LOAD MORE DATA</span>
            <span className="material-symbols-outlined text-primary animate-bounce">keyboard_double_arrow_down</span>
          </button>
        </div>
      </section>
    </div>
  );
}
