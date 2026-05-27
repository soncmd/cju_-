import React from 'react';
import { Globe, Mail, Share2 } from 'lucide-react';

export default function Footer() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '청주대학교 모바일 포털',
        text: '역사에 묻고 미래에 답하는 청주대학교 공식 모바일 포털입니다.',
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('주소가 복사되었습니다.');
    }
  };

  return (
    <footer className="bg-deep-navy text-white pb-32 pt-12">
      <div className="flex flex-col items-center w-full px-6 text-center max-w-7xl mx-auto">
        {/* CNU Inverted logo */}
        <img 
          alt="Cheongju University Inverted Logo" 
          className="h-10 mb-8 invert brightness-0 opacity-70 object-contain mx-auto"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujTQzNN4cJQ3hMsOGdDxIGLCuKiBvb1wYKhJsjA8tRAuFYxFfOK1npT_nw2Gjhy-aoiQgUN7L6NWfQvroJhczOOHakGGI_4TYwHBgaETxXvMi4FK8OfByRYfSXkMRscXnZWBis2NeZA2Y8LqAkKNqmOEfVE3zqrnT8oYcPvX3R4ktN1mTXFIOErLFxZ4cQAycWehgYgoP1W9m2e7MaST0tTVn-3t2L6Efj9kdRPV9gQzwZp2l4GoeRm-ZTR"
        />

        {/* Footer Navigation */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-10 text-sm">
          <a href="#" className="font-semibold text-white/70 hover:text-electric-green transition-colors thick-underline">개인정보 처리방침</a>
          <a href="#" className="font-semibold text-white/70 hover:text-electric-green transition-colors thick-underline">찾아오시는 길</a>
          <a href="#" className="font-semibold text-white/70 hover:text-electric-green transition-colors thick-underline">캠퍼스 맵</a>
        </nav>

        {/* Dynamic Contact details */}
        <div className="text-white/50 space-y-2 mb-10 text-xs md:text-sm">
          <p>[28503] 충청북도 청주시 청원구 대성로 298</p>
          <p>TEL. 043-229-8114 | FAX. 043-229-8110</p>
          <p className="mt-4 font-mono select-none tracking-wider text-white/30">
            COPYRIGHT © 2026 CHEONGJU UNIVERSITY. ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* External Social Actions */}
        <div className="flex gap-4">
          <a 
            href="https://www.cju.ac.kr" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/15 transition-all text-electric-green hover:scale-115 flex items-center justify-center cursor-pointer"
            title="청주대 웹사이트 방문"
          >
            <Globe className="w-5 h-5" />
          </a>
          <a 
            href="mailto:admission@cju.ac.kr"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/15 transition-all text-electric-green hover:scale-115 flex items-center justify-center cursor-pointer"
            title="입학팀 메일 문의"
          >
            <Mail className="w-5 h-5" />
          </a>
          <button 
            onClick={handleShare}
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/15 transition-all text-electric-green hover:scale-115 flex items-center justify-center cursor-pointer"
            title="페이지 링크 공유"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
