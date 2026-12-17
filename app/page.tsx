"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [active, setActive] = useState("card");

  return (
    <main className="min-h-screen bg-[#edf5f8] flex justify-center">
      <div className="relative w-full max-w-[430px] min-h-screen bg-white shadow-xl overflow-hidden">

        {/* HEADER */}
        <header className="h-[70px] flex items-center justify-between px-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="relative">
                <img className="w-16" src="/udbra.svg" />

              <span className="absolute -top-1 right-[-4px] text-[7px] text-[#f5a623]">
                ®
              </span>

            </div>
          </div>

          <button className="text-gray-700 text-2xl">
            ☰
          </button>
        </header>

        {/* LINK / QR */}
        <div className="px-5 pt-4 text-right">
          <p className="text-[10px] text-gray-500">
            Valide em{" "}
            <span className="text-[#1685b7] font-semibold">
              MinhaEstudante.org.br
            </span>
          </p>

          <p className="text-[9px] text-gray-500">
            ou lendo o QR Code na carteirinha
          </p>
        </div>

        {/* CARD */}
        <section className="px-5 pt-4">
          <div className="relative overflow-hidden rounded-[15px] bg-white shadow-md border border-gray-100">

            {/* DECORAÇÃO SUPERIOR */}
            <div className="absolute left-[-30px] top-[-10px] w-[105px] h-[90px] bg-[#e81e8c] rounded-full" />

            <div className="absolute right-[-50px] top-[35px] w-[100px] h-[140px] bg-[#5a2bbd] rotate-[30deg] opacity-90" />

            {/* CONTEÚDO DO CARD */}
            <div className="relative p-4">

              <div className="flex gap-3">

                {/* FOTO */}
                <div className="w-[95px] h-[120px] bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-500">
                    <img src="/sk.jpeg" />
                  </div>
                </div>

                {/* DADOS */}
                <div className="flex-1 text-[10px] text-gray-700">

                  <div className="flex justify-end mb-2">
                    <div className="text-right">
                      <img src="/cie.svg" />

                      <div className="text-[7px] text-gray-500">
                        Carteira Livre Estudante
                      </div>
                    </div>
                  </div>

                  <p className="font-bold text-[13px]">
                    Gabriel Scala de França Fernandes
                  </p>

                  <p>
                    <strong>CPF:</strong> 529.013.988-55
                  </p>

                  <p>
                    <strong>Nascimento:</strong> 11/09/2005
                  </p>

                  <p>
                    <strong>Instituição:</strong> UNIP 
                  </p>

                  <p>
                    <strong>Curso:</strong> Análise e Desenvolvimento...
                  </p>

                  <p>
                    <strong>Validade:</strong> 12/2027
                  </p>

                </div>
              </div>

              {/* PARTE INFERIOR */}
              <div className="flex items-end justify-between mt-3">

                <div>
                  <p className="text-[12px] text-gray-500">
                   COD USO
                  </p>

                  <p className="text-[10px] font-bold">
                  FEX-04IU
                  </p>
                </div>

                {/* QR CODE FAKE */}
                <div className="w-[60px] h-[60px] bg-white border-2 border-gray-800 grid grid-cols-5 gap-[2px] p-1">

                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className={
                        [0, 1, 3, 5, 7, 9, 11, 13, 15, 18, 20, 22, 24, 26, 32].includes(i)
                          ? "bg-black"
                          : "bg-white"
                      }
                    />
                  ))}

                </div>
              </div>

              {/* ANO */}
              <div className="mt-2 text-[#1679b2] font-black text-3xl">
                2026
              </div>

            </div>
          </div>
        </section>

        {/* DOWNLOAD */}
        <section className="px-5 pt-5 text-center">

          <p className="text-[11px] text-gray-500">
            Baixe o App do UDBRA
          </p>

          <p className="text-[10px] text-gray-400 mb-3">
            Sua carteirinha de estudante sempre com você!
          </p>

          <div className="flex justify-center gap-2">

            {/* APP STORE */}
            <button className="bg-black text-white rounded-md px-3 py-1.5 flex items-center gap-2">
              <span className="text-lg">●</span>

              <div className="text-left leading-none">
                <span className="text-[7px] block">
                  Disponível na
                </span>

                <span className="text-[11px] font-semibold">
                  App Store
                </span>
              </div>
            </button>

            {/* GOOGLE PLAY */}
            <button className="bg-black text-white rounded-md px-3 py-1.5 flex items-center gap-2">

              <span className="text-green-400 text-lg">
                ▶
              </span>

              <div className="text-left leading-none">
                <span className="text-[7px] block">
                  DISPONÍVEL NO
                </span>

                <span className="text-[11px] font-semibold">
                  Google Play
                </span>
              </div>

            </button>

          </div>
        </section>

        {/* BOTÃO FLUTUANTE */}
        <button className="absolute right-4 bottom-[75px] w-[46px] h-[46px] rounded-full bg-[#008bd2] shadow-lg flex items-center justify-center">

          <div className="w-[22px] h-[22px] rounded-full border-[3px] border-white" />

        </button>

        {/* BOTTOM NAVIGATION */}
        <nav className="absolute bottom-0 left-0 right-0 h-[65px] bg-white border-t border-gray-100 flex items-center justify-around">

          <button
            onClick={() => setActive("document")}
            className={`flex flex-col items-center ${active === "document"
              ? "text-[#1685b7]"
              : "text-gray-400"
              }`}
          >
            <span className="text-xl">▤</span>
          </button>

          <button
            onClick={() => setActive("card")}
            className={`flex flex-col items-center ${active === "card"
              ? "text-[#1685b7]"
              : "text-gray-400"
              }`}
          >
            <span className="text-xl">▣</span>
          </button>

          <button
            onClick={() => setActive("profile")}
            className={`flex flex-col items-center ${active === "profile"
              ? "text-[#1685b7]"
              : "text-gray-400"
              }`}
          >
            <span className="text-xl">♙</span>
          </button>

        </nav>

      </div>
    </main>
  );
}