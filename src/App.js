import React, { useState, useEffect, useRef } from 'react';
import { Play, Check, Lock, ArrowRight, Smartphone, Key, MessageCircle, AlertTriangle, Sparkles, Heart, Star } from 'lucide-react';

export default function KnowledgeMetaboLP() {
  const [showOffer, setShowOffer] = useState(false);
  const offerRef = useRef(null);

  // デモ用に5秒後にオファーを表示
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOffer(true);
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden selection:bg-rose-200 selection:text-rose-900">
      
      {/* --- 1. ヘッダー (FV: First View) --- */}
      <header className="relative pt-12 pb-20 px-4 md:pt-24 md:pb-32 overflow-hidden">
        {/* 背景装飾: エレガントなオーブ */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-rose-100 to-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-tr from-amber-100 to-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white border border-rose-200 shadow-sm text-rose-600 text-xs md:text-sm font-bold tracking-widest mb-8 uppercase">
            <Sparkles className="w-4 h-4" />
            Brain Science × Wealth
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-8 text-slate-900">
            <span className="block text-2xl md:text-3xl font-medium text-slate-500 mb-4 tracking-normal">
              真面目に頑張るあなたが、なぜか
            </span>
            <span className="relative inline-block">
              <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-500">
                お金の不安
              </span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-rose-200/50 -z-10 transform -rotate-1 rounded-full"></span>
            </span>
            から<br className="hidden md:block" />
            抜け出せない理由。
          </h1>
          
          <p className="text-base md:text-lg text-slate-600 mb-12 max-w-2xl mx-auto leading-loose font-medium">
            数秘も引き寄せも学んだ。<br className="md:hidden"/>
            でも、現実は変わらなかった。<br/>
            それは、あなたの脳が<span className="text-rose-600 font-bold border-b border-rose-400">「知識メタボ」</span>になっているからです。<br/>
            脳科学が解明した<span className="font-bold text-amber-600">「鏡の法則」</span>で、<br className="md:hidden"/>
            自動的に豊かになる秘密を公開します。
          </p>

          {/* Video Player Container (Elegant Style) */}
          <div className="relative max-w-4xl mx-auto mb-6">
            {/* 装飾フレーム */}
            <div className="absolute -inset-1 bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400 rounded-2xl blur opacity-30"></div>
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl aspect-video group cursor-pointer">
              
              {/* Thumbnail Placeholder */}
              <div className="absolute inset-0 bg-slate-900">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                {/* イメージ画像（ダミー） */}
                <div className="w-full h-full flex items-center justify-center text-white/10 text-9xl font-serif italic">
                  Brain
                </div>
              </div>
              
              {/* Play Button - Elegant & Impact */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform duration-500 group-hover:scale-105">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50 shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:bg-white/30 transition-all">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-rose-500 ml-1" fill="currentColor" />
                  </div>
                </div>
                <p className="mt-4 text-white font-bold text-sm md:text-base tracking-[0.2em] uppercase drop-shadow-md">
                  Watch the Story
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 tracking-wide">※音声をONにしてご覧ください（視聴時間：約15分）</p>
        </div>
      </header>

      {/* --- 2. 問題提起 (Agitation: Magazine Style) --- */}
      <section className="py-20 md:py-32 px-4 bg-slate-50 relative overflow-hidden">
        {/* 背景文字装飾 */}
        <div className="absolute top-10 left-0 text-[10rem] md:text-[15rem] font-bold text-slate-200/40 pointer-events-none -z-10 leading-none">WHY?</div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-800">
              こんな<span className="text-rose-600 font-serif italic">「矛盾」</span>、<br className="md:hidden"/>感じていませんか？
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-rose-500 to-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-lg rounded-br-lg shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-rose-500 transition-colors duration-300">
                <span className="text-2xl font-serif font-bold text-rose-500 group-hover:text-white transition-colors">01</span>
              </div>
              <h3 className="font-bold text-lg mb-3 text-slate-800">インプット過多</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                知識はあるのに、なぜか口座残高が変わらない。<br/>
                <span className="text-rose-500 text-xs font-bold mt-2 block">▶︎ まさに「知識メタボ」状態</span>
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-lg rounded-br-lg shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-300 border border-slate-100 group relative z-10 md:-translate-y-4">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <AlertTriangle className="w-6 h-6 text-amber-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-slate-800">心のブレーキ</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                「稼ぎたい」のに、いざ行動しようとすると体が重くなる。<br/>
                <span className="text-amber-500 text-xs font-bold mt-2 block">▶︎ アクセルとブレーキの同時踏み</span>
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-lg rounded-br-lg shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-slate-500 transition-colors duration-300">
                <Lock className="w-6 h-6 text-slate-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-slate-800">孤独な迷子</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                一人で内観やブロック解除を試みたが、何も変わらなかった。<br/>
                <span className="text-slate-500 text-xs font-bold mt-2 block">▶︎ 自分の背中は見えない</span>
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
             <p className="text-lg md:text-xl font-medium text-slate-700 leading-loose">
               あなたが悪いのではありません。<br/>
               脳の<span className="text-white bg-slate-800 px-2 py-1 mx-1 text-sm md:text-base align-middle">ホメオスタシス</span>という機能が、<br className="md:hidden"/>
               変化を止めているだけなのです。
             </p>
          </div>
        </div>
      </section>

      {/* --- 3. 解決策 (Benefits: Clean & Clear) --- */}
      <section className="py-20 md:py-32 px-4 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          
          <div className="md:w-1/2 relative">
             <div className="absolute top-0 left-0 w-full h-full bg-rose-200 rounded-2xl transform rotate-3 -z-10"></div>
             <div className="bg-slate-100 rounded-2xl p-8 md:p-12 h-full flex items-center justify-center">
                {/* 抽象的なイメージ図 */}
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 border-2 border-rose-300 rounded-full animate-ping opacity-20"></div>
                  <div className="absolute inset-4 border-2 border-rose-400 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-rose-500" strokeWidth={1} />
                  </div>
                </div>
             </div>
          </div>

          <div className="md:w-1/2">
            <h2 className="text-2xl md:text-4xl font-bold mb-8 leading-snug">
              この動画を見るだけで、<br/>
              あなたの脳は<br/>
              <span className="text-rose-500">「自動モード」</span>へ変わる。
            </h2>

            <ul className="space-y-6">
              {[
                { title: "根本原因の特定", desc: "なぜ努力が空回りしていたのか、脳科学的に腑に落ちる" },
                { title: "「他力（鏡）」の魔法", desc: "一人で頑張るのをやめた瞬間、現実が動き出す" },
                { title: "お金の不安からの解放", desc: "ブレーキが外れ、勝手に体が動く感覚を手に入れる" }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-rose-400 to-pink-500 flex items-center justify-center mt-1 shadow-lg shadow-rose-200">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                    <p className="text-slate-500 text-sm mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- 4. オファー提示 & CTA (Elegant Popup Style) --- */}
      <div 
        ref={offerRef}
        className={`transition-all duration-1000 ease-in-out ${showOffer ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        {showOffer && (
          <>
            <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white relative overflow-hidden">
               {/* ラグジュアリーな背景装飾 */}
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
               <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-900/30 rounded-full blur-3xl"></div>

              <div className="max-w-4xl mx-auto text-center relative z-10">
                
                <div className="mb-8">
                  <span className="inline-block border border-amber-400/50 text-amber-400 px-6 py-2 rounded-full text-sm tracking-widest uppercase">
                    Special Invitation
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
                  さとりくんが、<br/>
                  あなたの<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">「鏡」</span>になります。
                </h2>
                
                <p className="text-slate-300 mb-12 leading-loose max-w-2xl mx-auto font-light">
                  自分の背中は、自分では絶対に見えません。<br/>
                  本気で人生を変えたい方へ。<br/>
                  私が直接あなたの脳のブレーキを見つけ出し、解除する<br/>
                  <strong className="text-white border-b border-white pb-1">「個別セッション（先行案内）」</strong>を人数限定で行います。
                </p>

                {/* --- 5. アクションエリア (Premium Card) --- */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl max-w-2xl mx-auto relative overflow-hidden">
                   {/* 光の反射 */}
                   <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

                   <h3 className="text-xl md:text-2xl font-bold mb-8 flex items-center justify-center gap-3 text-white">
                     <Key className="w-5 h-5 text-amber-400" />
                     先行案内の受け取り方
                   </h3>
                   
                   <div className="grid md:grid-cols-3 gap-6 mb-10 text-center md:text-left">
                     <div className="flex flex-col items-center md:items-start">
                       <div className="text-4xl font-serif text-slate-500/50 mb-2">01</div>
                       <p className="text-sm text-slate-300">下のボタンから<br/>LINEを開く</p>
                     </div>
                     <div className="flex flex-col items-center md:items-start relative">
                       {/* Arrow for desktop */}
                       <div className="hidden md:block absolute top-4 -left-3 w-6 h-[1px] bg-slate-600"></div>
                       <div className="text-4xl font-serif text-rose-500 mb-2">02</div>
                       <p className="text-sm text-slate-300">キーワード<br/><span className="text-white font-bold text-lg border-b border-rose-500">『覚悟』</span>と送る</p>
                     </div>
                     <div className="flex flex-col items-center md:items-start relative">
                       <div className="hidden md:block absolute top-4 -left-3 w-6 h-[1px] bg-slate-600"></div>
                       <div className="text-4xl font-serif text-slate-500/50 mb-2">03</div>
                       <p className="text-sm text-slate-300">自動で案内が<br/>届きます</p>
                     </div>
                   </div>

                   <button className="w-full relative group overflow-hidden rounded-xl shadow-[0_0_40px_rgba(34,197,94,0.4)]">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-300 group-hover:scale-105"></div>
                      <div className="relative py-5 px-6 flex items-center justify-center gap-4">
                        <MessageCircle className="w-7 h-7 text-white" />
                        <span className="text-lg md:text-xl font-bold text-white tracking-wide">LINEで『覚悟』を送る</span>
                        <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform" />
                      </div>
                      {/* Shine Effect */}
                      <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] animate-shimmer"></div>
                   </button>
                   
                   <p className="mt-6 text-xs text-slate-400 tracking-wider">
                     ※キーワードは漢字2文字のみ。他の文字は含めないでください。
                   </p>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* --- 6. フッター (Clean & Minimal) --- */}
      <footer className="bg-slate-50 text-slate-500 py-16 px-4 border-t border-slate-200">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto bg-slate-200 rounded-full mb-6 overflow-hidden relative">
             {/* Profile Image */}
             <div className="absolute inset-0 flex items-center justify-center text-3xl">🧘‍♂️</div>
          </div>
          <h4 className="font-bold text-slate-800 text-lg mb-2">Guide: Satori-kun</h4>
          <p className="text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            かつて3年間、ノウハウコレクターとして知識メタボに陥り、借金と不安の中で過ごす。
            あるメンター（鏡）との出会いで「脳のブレーキ」の外し方を知り、V字回復。
            現在は「親しみやすいが核心を突く」ガイドとして、迷える勉強家たちを導いている。
          </p>
          <div className="flex justify-center gap-6 text-xs tracking-widest uppercase mb-8">
            <span className="hover:text-rose-500 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-rose-500 cursor-pointer">Terms of Service</span>
          </div>
          <p className="text-xs text-slate-400">
            © Satori-kun Project. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Scroll Trigger Button (Mobile) */}
      {showOffer && (
        <div className="fixed bottom-6 right-6 z-50 md:hidden animate-bounce">
          <button 
            onClick={() => offerRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white p-4 rounded-full shadow-lg shadow-rose-500/40"
          >
            <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Debug Info */}
      {!showOffer && (
         <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 text-white text-[10px] py-1 text-center z-50 backdrop-blur-sm">
           Demo: オファーは5秒後に表示されます
         </div>
      )}
    </div>
  );
}