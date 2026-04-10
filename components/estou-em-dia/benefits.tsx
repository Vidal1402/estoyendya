"use client"

import Image from "next/image"
import { CheckCircle, Bell } from "lucide-react"

export function Benefits() {
  const benefits = [
    "Limpeza de CPF e CNPJ",
    "Restauração de Score",
    "Blindagem 12 meses",
    "em até 30 dias",
    "100% dentro da Lei!",
  ]

  return (
    <section
      id="beneficios"
      className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))] overflow-x-clip border-t border-slate-200 bg-white pb-14 pt-10 max-md:relative max-md:z-[2] max-md:-mt-14 max-md:rounded-t-[1.75rem] max-md:border-t-0 max-md:bg-white max-md:pt-7 max-md:shadow-[0_-16px_48px_-20px_rgba(15,23,42,0.1)] md:scroll-mt-28 md:pb-24 md:pt-12 md:shadow-none"
    >
      <div className="mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14 lg:gap-16">
          {/* Imagem: depois do texto no mobile; coluna esquerda no md+ */}
          <div className="relative order-2 mx-auto w-full max-w-lg min-w-0 md:order-1 md:mx-0 md:max-w-none md:-mx-2 lg:mx-0">
            {/* Score Card */}
            <div className="absolute left-2 top-2 z-10 max-w-[min(calc(100%-1rem),16rem)] rounded-lg bg-white p-2.5 shadow-lg sm:left-5 sm:top-5 sm:max-w-none sm:rounded-xl sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative h-12 w-12 shrink-0 sm:h-16 sm:w-16">
                  <svg className="h-12 w-12 -rotate-90 transform sm:h-16 sm:w-16" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#E5E7EB"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#4ADE80"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray="175.93"
                      strokeDashoffset="0.18"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[#0F172A] sm:text-lg">
                    999
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-500 sm:text-xs">de 1000</p>
                  <p className="text-[10px] text-gray-600 sm:text-xs">Seu score de crédito</p>
                  <p className="text-xs font-semibold text-[#4ADE80] sm:text-sm">está excelente!</p>
                </div>
              </div>
            </div>

            {/* Main Image — maior */}
            <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200/70">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/medium-shot-old-woman-library-YDFDjb4OxLlIvgE4NL4lAsaXo3B7DU.jpg"
                alt="Senhora sorrindo"
                width={960}
                height={1200}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full min-h-[380px] object-cover object-center sm:min-h-[440px] md:min-h-[min(70vh,560px)] lg:min-h-[min(78vh,640px)]"
              />
            </div>

            {/* Notification bar */}
            <div className="absolute bottom-3 left-3 right-3 flex min-w-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-2 shadow-lg sm:bottom-5 sm:left-5 sm:right-5 sm:gap-3 sm:px-4 sm:py-3">
              <Bell className="h-4 w-4 shrink-0 text-[#2563EB] sm:h-5 sm:w-5" aria-hidden />
              <span className="min-w-0 flex-1 text-left text-[11px] font-medium leading-tight text-[#0F172A] sm:text-sm">
                Você não possui dívidas negativadas
              </span>
              <span className="ml-auto bg-[#4ADE80] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
            </div>
          </div>

          {/* Conteúdo: primeiro no mobile; coluna direita no md+ */}
          <div className="relative order-1 text-center md:order-2 md:text-left">
            {/* Leaf icon */}
            <div className="mb-6 flex justify-center md:justify-start">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path d="M12 36C12 36 16 28 24 24C32 20 40 12 40 12C40 12 36 20 28 24C20 28 12 36 12 36Z" fill="#4ADE80"/>
                <path d="M20 36C20 36 22 30 28 27C34 24 40 18 40 18C40 18 38 24 32 27C26 30 20 36 20 36Z" fill="#0F172A"/>
              </svg>
            </div>

            <h3 className="mb-2 text-[1.625rem] font-bold leading-tight text-[#0F172A] min-[400px]:text-3xl md:text-4xl">
              Limpe seu nome agora,
            </h3>
            <p className="mb-8 text-[1.625rem] font-bold leading-tight text-[#4ADE80] min-[400px]:text-3xl md:text-4xl">
              pague suas dívidas depois!
            </p>

            {/* Benefits list */}
            <div className="mb-8 space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start justify-center gap-3 sm:items-center md:justify-start"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80] sm:mt-0 sm:h-6 sm:w-6" />
                  <span className="max-w-[20rem] text-left text-base font-medium text-[#0F172A] sm:max-w-none sm:text-lg">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* Legal stamp */}
            <div className="mb-8 inline-block rotate-[-8deg] transform md:block">
              <p className="text-[#4ADE80] text-xl md:text-2xl font-bold uppercase tracking-wide">
                É SEU<br />DIREITO POR LEI!
              </p>
            </div>

            {/* Logo — oculto no mobile */}
            <div className="hidden justify-center md:flex md:justify-end">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/estou%20em%20dia%20%282%29-AtOTMgHPN7WvuPul9hLsHFWkaviLxX.png"
                alt="Estou em Dia"
                width={150}
                height={75}
                className="h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
