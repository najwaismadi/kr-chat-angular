
import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContextOption {
  id: 'professor' | 'friend' | 'stranger' | 'formal';
  label: string;
}

interface PragmaticResult {
  registerBadge: 'Jondaemal' | 'Banmal';
  targetStyle: string;
  koreanExample: string;
  romanization: string;
  meaning: string;
  explanation: string;
  verbNote: string;
}

interface RegisterCardInfo {
  id: 'jondaemal' | 'banmal';
  badge: string;
  title: string;
  explanation: string;
  promptLabel: string;
  exampleKorean: string;
  exampleTranslation: string;
}

interface VerbEntry {
  keys: string[];
  label: string;
  banmalSentence: string;
  banmalRoman: string;
  banmalMeaning: string;
  banmalNote: string;
  jondaemalSentence: string;
  jondaemalRoman: string;
  jondaemalMeaning: string;
  jondaemalNote: string;
  formalSentence: string;
  formalRoman: string;
  formalMeaning: string;
  formalNote: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly chatlingId = '4485822317';

  activeTab: 'checker' | 'levels' | 'about' = 'checker';

  registerCards: RegisterCardInfo[] = [
    {
      id: 'jondaemal',
      badge: 'SOPAN & BERADAB',
      title: 'Jondaemal (존댓말)',
      explanation:
        'Gaya pertuturan sopan ini sesuai digunakan ketika berbual dengan pensyarah, senior atau individu yang anda hormati.',
      promptLabel: 'Bila nak tunjuk rasa hormat?',
      exampleKorean: '교수님, 지금 질문해도 괜찮을까요?',
      exampleTranslation: '(Pensyarah, bolehkah saya bertanya sekarang?)',
    },
    {
      id: 'banmal',
      badge: 'SANTAI & MESRA',
      title: 'Banmal (반말)',
      explanation:
        'Gaya pertuturan ini sesuai digunakan ketika berbual dengan kawan rapat, keluarga atau individu yang mempunyai hubungan akrab dengan anda.',
      promptLabel: 'Bila dah selesa, boleh lebih santai!',
      exampleKorean: '어디 가? 나도 같이 갈래!',
      exampleTranslation: '(Nak ke mana? Aku pun nak ikut sekali! — kawan rapat)',
    },
  ];

  contexts: ContextOption[] = [
    { id: 'professor', label: 'Pensyarah atau Senior' },
    { id: 'friend', label: 'Kenalan Rapat' },
    { id: 'stranger', label: 'Kenalan Baru' },
    { id: 'formal', label: 'Situasi Formal' },
  ];

  selectedContext: ContextOption['id'] = 'professor';
  queryInput = '';

  recentSearches: string[] = ['makan', 'lari', 'duduk', 'balik'];

  result: PragmaticResult;

  private readonly verbBank: VerbEntry[] = [
    {
      keys: ['makan', '먹다', '먹어', '밥'],
      label: '먹다 (makan)',
      banmalSentence: '너 밥 먹었어? 같이 먹을래?',
      banmalRoman: 'Neo bap meogeosseo? Gachi meogeullae?',
      banmalMeaning: 'Kau dah makan? Nak makan sama tak?',
      banmalNote: 'Kata dasar 먹다 berubah kepada 먹었어 (dah makan) dan 먹을래 (nak makan tak) untuk ajakan santai.',
      jondaemalSentence: '식사하셨어요? 같이 식사하실래요?',
      jondaemalRoman: 'Siksahasyeosseoyo? Gachi siksahasillaeyo?',
      jondaemalMeaning: 'Sudah makan? Nak makan bersama ke?',
      jondaemalNote: 'Untuk orang lebih tua atau pensyarah/kenalan baru, gunakan 식사하다 atau bentuk hormat -어요/-아요.',
      formalSentence: '점심 식사하셨습니까?',
      formalRoman: 'Jeomsim siksahasyeotseumnikka?',
      formalMeaning: 'Sudahkah anda menikmati makan tengah hari?',
      formalNote: 'Akhiran -습니까/-ㅂ니까 sesuai untuk suasana rasmi atau majlis tertentu.',
    },
    {
      keys: ['minum', 'minum air', '마시다', '마셔', '물'],
      label: '마시다 (minum)',
      banmalSentence: '물 좀 마실래? 나 커피 마셔.',
      banmalRoman: 'Mul jom masillae? Na keopi masyeo.',
      banmalMeaning: 'Nak minum air sikit tak? Aku minum kopi.',
      banmalNote: 'Kata dasar 마시다 menjadi 마실래 (nak minum tak) atau 마셔 (minum) dalam ayat santai.',
      jondaemalSentence: '물 좀 마실래요? 따뜻한 차 드실래요?',
      jondaemalRoman: 'Mul jom masillaeyo? Ttatteuthan cha deusillaeyo?',
      jondaemalMeaning: 'Nak minum air sikit ke? Nak minum teh panas?',
      jondaemalNote: 'Bentuk 드시다 digunakan sebagai kata hormat bagi minum/makan untuk individu yang dihormati.',
      formalSentence: '음료를 준비해 드렸습니다.',
      formalRoman: 'Eumryoreul junbihae deuryeotseumnida.',
      formalMeaning: 'Minuman telah disediakan untuk anda.',
      formalNote: 'Bentuk -습니다 digunakan dalam situasi rasmi atau layanan formal.',
    },
    {
      keys: ['pergi', '가다', '가', '어디'],
      label: '가다 (pergi)',
      banmalSentence: '어디 가? 나도 같이 갈래!',
      banmalRoman: 'Eodi ga? Nado gachi gallae!',
      banmalMeaning: 'Nak ke mana? Aku pun nak ikut sekali!',
      banmalNote: 'Kata dasar 가다 menjadi 가 (pergi) atau 갈래 (nak pergi tak) dalam gaya santai.',
      jondaemalSentence: '어디 가세요? 조심히 가세요!',
      jondaemalRoman: 'Eodi gaseyo? Josimhi gaseyo!',
      jondaemalMeaning: 'Nak ke mana? Hati-hati jalan ya!',
      jondaemalNote: 'Akhiran -세요 menunjukkan rasa hormat dan keprihatinan kepada orang yang disapa.',
      formalSentence: '회의실로 이동하시겠습니다.',
      formalRoman: 'Hoeuisillo idonghasigetseumnida.',
      formalMeaning: 'Kita akan bergerak ke bilik mesyuarat.',
      formalNote: 'Dalam konteks formal, kata kerja seperti 이동하다 (bergerak/pergi) sering digunakan.',
    },
    {
      keys: ['datang', '오다', '와', '왔어'],
      label: '오다 (datang)',
      banmalSentence: '언제 와? 빨리 와!',
      banmalRoman: 'Eonje wa? Ppalli wa!',
      banmalMeaning: 'Bila sampai/datang? Cepatlah datang!',
      banmalNote: 'Kata dasar 오다 bertukar kepada 와 untuk ajakan atau soalan santai.',
      jondaemalSentence: '언제 오세요? 잘 오셨어요!',
      jondaemalRoman: 'Eonje oseyo? Jal osyeosseoyo!',
      jondaemalMeaning: 'Bila datang? Selamat datang!',
      jondaemalNote: 'Bentuk 오세요 / 오셨어요 digunakan untuk menyapa dengan sopan.',
      formalSentence: '참석해 주셔서 감사합니다.',
      formalRoman: 'Chamseokhae jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih kerana sudi hadir.',
      formalNote: 'Sesuai untuk majlis, seminar, atau urusan rasmi.',
    },
    {
      keys: ['tidur', '자다', '자', '잤어'],
      label: '자다 (tidur)',
      banmalSentence: '오늘 일찍 잘 거야? 난 졸려.',
      banmalRoman: 'Oneul iljjik jal geoya? Nan jollyeo.',
      banmalMeaning: 'Hari ni nak tidur awal ke? Aku dah mengantuk.',
      banmalNote: 'Kata dasar 자다 menjadi 잘 거야 (nak tidur ke) dalam pertuturan santai.',
      jondaemalSentence: '오늘 일찍 주무실 거예요? 푹 주무세요!',
      jondaemalRoman: 'Oneul iljjik jumusil geoyeyo? Puk jumuseyo!',
      jondaemalMeaning: 'Hari ni nak tidur awal ke? Selamat tidur dengan lena!',
      jondaemalNote: 'Kata hormat untuk tidur ialah 주무시다 (jumusida) apabila merujuk kepada orang lebih tua/dihormati.',
      formalSentence: '휴식 시간을 안내해 드리겠습니다.',
      formalRoman: 'Hyusik siganeul annaehae deurigetseumnida.',
      formalMeaning: 'Waktu rehat akan dimaklumkan.',
      formalNote: 'Gunakan gaya rasmi -습니다 untuk pengumuman atau jadual.',
    },
    {
      keys: ['belajar', '공부하다', '공부', '시험'],
      label: '공부하다 (belajar)',
      banmalSentence: '시험 공부했어? 나 아직 못 했어.',
      banmalRoman: 'Siheom gongbuhaesseo? Na ajik mot haesseo.',
      banmalMeaning: 'Kau dah study untuk exam? Aku belum buat lagi.',
      banmalNote: '공부하다 (belajar) menjadi 공부했어 (dah belajar) untuk soalan santai.',
      jondaemalSentence: '한국어 공부 열심히 하고 계세요?',
      jondaemalRoman: 'Hangugeo gongbu yeolsimhi hago gyeseyo?',
      jondaemalMeaning: 'Sedang tekun belajar bahasa Korea ke?',
      jondaemalNote: 'Bentuk -고 계세요 ialah ungkapan hormat bagi "sedang melakukan sesuatu".',
      formalSentence: '본 과목의 학습 목표를 안내합니다.',
      formalRoman: 'Bon gwamogui hakseup mokpyoreul annaehamnida.',
      formalMeaning: 'Objektif pembelajaran kursus ini dimaklumkan.',
      formalNote: 'Sesuai untuk pembentangan akademik atau penyampaian formal.',
    },
    {
      keys: ['kerja', 'bekerja', '일하다', '일', '알바'],
      label: '일하다 (bekerja)',
      banmalSentence: '오늘도 일해? 힘들겠다.',
      banmalRoman: 'Oneuldo ilha? Himdeulgetda.',
      banmalMeaning: 'Hari ni pun kerja ke? Penat mesti.',
      banmalNote: '일하다 (bekerja) menjadi 일해 dalam ayat santai.',
      jondaemalSentence: '오늘도 일하세요? 수고 많으세요!',
      jondaemalRoman: 'Oneuldo ilhaseyo? Sugo maneuseyo!',
      jondaemalMeaning: 'Hari ni pun bekerja ke? Terima kasih atas usaha!',
      jondaemalNote: 'Akhiran -세요 mengekalkan nada sopan dan menghargai.',
      formalSentence: '업무 진행 상황을 보고드리겠습니다.',
      formalRoman: 'Eommu jinhaeng sanghwangeul bogodeurigetseumnida.',
      formalMeaning: 'Status pelaksanaan tugasan akan dilaporkan.',
      formalNote: 'Gunakan -겠습니다 untuk penyataan rasmi dalam mesyuarat atau laporan.',
    },
    {
      keys: ['lihat', 'tengok', 'tonton', '보다', '봐', '드라마', '영화'],
      label: '보다 (melihat / menonton)',
      banmalSentence: '이 드라마 봤어? 진짜 재밌어!',
      banmalRoman: 'I deurama bwasseo? Jinjja jaemisseo!',
      banmalMeaning: 'Kau dah tengok drama ni? Memang best gila!',
      banmalNote: '보다 (melihat/menonton) bertukar kepada 봤어 (dah tengok) dalam ayat santai.',
      jondaemalSentence: '이 자료 한번 봐주실 수 있어요?',
      jondaemalRoman: 'I jaryo hanbeon bwajusil su isseoyo?',
      jondaemalMeaning: 'Boleh tolong semak/lihat bahan ni sekali?',
      jondaemalNote: 'Bentuk -아/어 주시다 digunakan bila meminta bantuan dengan sopan.',
      formalSentence: '제시된 자료를 검토해 주시기 바랍니다.',
      formalRoman: 'Jesidoen jaryoreul geomtohae jusigi baramnida.',
      formalMeaning: 'Mohon agar bahan yang dikemukakan dapat disemak.',
      formalNote: 'Frasa -기 바랍니다 sangat sesuai untuk arahan atau permohonan rasmi.',
    },
    {
      keys: ['baca', '읽다', '읽어', '책'],
      label: '읽다 (membaca)',
      banmalSentence: '이 책 읽어봤어? 나한테 빌려줄래?',
      banmalRoman: 'I chaek ilgeobwasseo? Nahante billyeojullae?',
      banmalMeaning: 'Kau pernah baca buku ni? Boleh pinjamkan kat aku tak?',
      banmalNote: '읽다 (membaca) menjadi 읽어봤어 (pernah baca) dalam gaya santai.',
      jondaemalSentence: '안내문 읽어보셨어요? 궁금한 점 있으세요?',
      jondaemalRoman: 'Annaemun ilgeobosyeosseoyo? Gunggeumhan jeom isseuseyo?',
      jondaemalMeaning: 'Sudah baca notis/panduan? Ada apa-apa yang nak ditanya?',
      jondaemalNote: 'Gunakan -아/어 보셨어요 untuk bertanya sama ada seseorang sudah mencuba membaca sesuatu.',
      formalSentence: '공지 사항을 끝까지 읽어 주십시오.',
      formalRoman: 'Gongji sahangeul kkeutkkaji ilgeo jusipsio.',
      formalMeaning: 'Sila baca pengumuman sehingga selesai.',
      formalNote: 'Bentuk -십시오 ialah arahan rasmi yang sopan.',
    },
    {
      keys: ['tulis', 'menulis', '쓰다', '써', '메모'],
      label: '쓰다 (menulis)',
      banmalSentence: '노트에 메모 써놨어? 나도 좀 보여줘.',
      banmalRoman: 'Noteue memo sseonwasseo? Nado jom boyeojwo.',
      banmalMeaning: 'Kau dah tulis nota kat buku? Tunjuk kat aku sikit.',
      banmalNote: '쓰다 (menulis) menjadi 써놨어 (dah catat/tulis) dalam perbualan santai.',
      jondaemalSentence: '이름이랑 연락처 적어주실 수 있어요?',
      jondaemalRoman: 'Ireumirang yeollakcheo jeogeojusil su isseoyo?',
      jondaemalMeaning: 'Boleh tolong tuliskan nama dan nombor telefon?',
      jondaemalNote: '적다/쓰다 dengan -어 주실 수 있어요 kedengaran sopan dan lembut.',
      formalSentence: '신청서를 정확히 작성해 주시기 바랍니다.',
      formalRoman: 'Sincheongseoreul jeonghwakhi jakseonghae jusigi baramnida.',
      formalMeaning: 'Sila lengkapkan borang permohonan dengan tepat.',
      formalNote: '작성하다 (mengisi/menulis borang) lebih tepat untuk situasi rasmi.',
    },
    {
      keys: ['dengar', '듣다', '들어', '음악', '노래'],
      label: '듣다 (mendengar)',
      banmalSentence: '이 노래 들어봤어? 요즘 자주 들어.',
      banmalRoman: 'I norae deureobwasseo? Yojeum jaju deureo.',
      banmalMeaning: 'Kau pernah dengar lagu ni? Kebelakangan ni selalu aku dengar.',
      banmalNote: '듣다 ialah kata kerja tak nalar (ㄷ-irregular) yang bertukar kepada 들어 bila ditambah vokal.',
      jondaemalSentence: '제 말씀 잘 들리세요? 목소리 괜찮아요?',
      jondaemalRoman: 'Je malsseum jal deulliseyo? Moksori gwaenchanayo?',
      jondaemalMeaning: 'Jelas tak suara saya kedengaran? Nada suara okay ke?',
      jondaemalNote: 'Gunakan 제 말씀 (kata-kata saya) dan -세요 untuk nada yang beradab.',
      formalSentence: '발표를 경청해 주셔서 대단히 감사합니다.',
      formalRoman: 'Balpyoreul gyeongcheonghae jusyeoseo daedanhi gamsahamnida.',
      formalMeaning: 'Sangat berterima kasih kerana sudi mendengar pembentangan ini.',
      formalNote: '경청하다 (mendengar dengan teliti) sesuai untuk ucapan atau pembentangan rasmi.',
    },
    {
      keys: ['cakap', 'bercakap', 'berbicara', '말하다', '말해', '얘기'],
      label: '말하다 (bercakap)',
      banmalSentence: '무슨 말이야? 다시 말해줘.',
      banmalRoman: 'Museun mariya? Dasi malhaejwo.',
      banmalMeaning: 'Maksud kau apa? Cuba cakap sekali lagi.',
      banmalNote: '말하다 (bercakap) menjadi 말해줘 (tolong beritahu/cakap) dalam gaya santai.',
      jondaemalSentence: '천천히 말씀해 주시면 더 잘 이해할 수 있어요.',
      jondaemalRoman: 'Cheoncheonhi malsseumhae jusimyeon deo jal ihaehal su isseoyo.',
      jondaemalMeaning: 'Kalau cakap perlahan sikit, saya lebih mudah faham.',
      jondaemalNote: '말씀하시다 ialah bentuk hormat bagi 말하다.',
      formalSentence: '핵심 내용을 간략히 말씀드리겠습니다.',
      formalRoman: 'Haeksim naeyongeul gallyakhi malsseumdeurigetseumnida.',
      formalMeaning: 'Isi utama akan disampaikan secara ringkas.',
      formalNote: '말씀드리다 sesuai apabila bercakap kepada pihak yang dihormati atau audiens rasmi.',
    },
    {
      keys: ['tanya', 'bertanya', '질문하다', '물어보다', '물어봐'],
      label: '질문하다 / 물어보다 (bertanya)',
      banmalSentence: '뭐 하나 물어봐도 돼? 이거 뭐야?',
      banmalRoman: 'Mwo hana mureobwado dwae? Igeo mwoya?',
      banmalMeaning: 'Boleh aku tanya satu benda tak? Ni apa?',
      banmalNote: '물어보다 sesuai untuk soalan santai kepada rakan rapat.',
      jondaemalSentence: '교수님, 지금 질문해도 괜찮을까요?',
      jondaemalRoman: 'Gyosunim, jigeum jilmunhaedo gwaenchaneulkkayo?',
      jondaemalMeaning: 'Pensyarah, bolehkah saya bertanya sekarang?',
      jondaemalNote: '질문하다 atau 여쭤보다 lebih sesuai untuk pensyarah, senior, dan kenalan baru.',
      formalSentence: '질의응답 시간에 질문해 주시기 바랍니다.',
      formalRoman: 'Jiruieungdap sigane jilmunhae jusigi baramnida.',
      formalMeaning: 'Soalan boleh dikemukakan semasa sesi soal jawab.',
      formalNote: 'Gunakan laras sopan-rasmi untuk aturan majlis atau kelas.',
    },
    {
      keys: ['beli', '사다', '사', '샀어'],
      label: '사다 (membeli)',
      banmalSentence: '이거 어디서 샀어? 나도 사고 싶어.',
      banmalRoman: 'Igeo eodiseo sasseo? Nado sago sipeo.',
      banmalMeaning: 'Kau beli ni kat mana? Aku pun nak beli.',
      banmalNote: '사다 (membeli) menjadi 샀어 (dah beli) dalam ayat santai.',
      jondaemalSentence: '선물 준비하셨어요? 어디서 사셨어요?',
      jondaemalRoman: 'Seonmul junbihasyeosseoyo? Eodiseo sasyeosseoyo?',
      jondaemalMeaning: 'Sudah sediakan hadiah? Beli kat mana?',
      jondaemalNote: '사셨어요 menambah nuansa hormat pada tindakan membeli.',
      formalSentence: '필요한 물품을 구매 완료했습니다.',
      formalRoman: 'Piryohan mulpumeul gumae wallyohaetseumnida.',
      formalMeaning: 'Barang keperluan telah selesai dibeli.',
      formalNote: '구매하다 (membeli/memperoleh) sering dipakai dalam konteks rasmi atau urusan.',
    },
    {
      keys: ['beri', 'bagi', '주다', '줘'],
      label: '주다 (memberi)',
      banmalSentence: '펜 좀 빌려줄래? 아니면 하나만 줘.',
      banmalRoman: 'Pen jom billyeojullae? Animyeon hanaman jwo.',
      banmalMeaning: 'Boleh pinjam pen tak? Atau bagilah satu je.',
      banmalNote: '주다 (memberi) menjadi 줘 (bagi) dalam ayat santai.',
      jondaemalSentence: '도움 주셔서 정말 감사해요!',
      jondaemalRoman: 'Doum jusyeoseo jeongmal gamsahaeyo!',
      jondaemalMeaning: 'Terima kasih banyak sebab dah bantu/bagi bantuan!',
      jondaemalNote: 'Bentuk 주셔서 digunakan bila seseorang memberikan bantuan kepada kita.',
      formalSentence: '귀중한 의견을 주셔서 감사합니다.',
      formalRoman: 'Gwijunghan uigyeoneul jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih atas pandangan yang amat bernilai.',
      formalNote: 'Sesuai untuk maklum balas rasmi atau penghargaan profesional.',
    },
    {
      keys: ['buat', 'membuat', '하다', '해', '했어'],
      label: '하다 (membuat / melakukan)',
      banmalSentence: '오늘 뭐 해? 같이 과제 할래?',
      banmalRoman: 'Oneul mwo hae? Gachi gwaje hallae?',
      banmalMeaning: 'Hari ni buat apa? Nak buat assignment sama tak?',
      banmalNote: '하다 menjadi 해 (buat) atau 할래 (nak buat tak) dalam pertuturan santai.',
      jondaemalSentence: '지금 뭐 하고 계세요? 바쁘세요?',
      jondaemalRoman: 'Jigeum mwo hago gyeseyo? Bappeuseyo?',
      jondaemalMeaning: 'Sekarang tengah buat apa? Sibuk ke?',
      jondaemalNote: 'Gunakan -고 계세요 untuk bertanya aktiviti seseorang secara sopan.',
      formalSentence: '프로젝트 발표를 진행하겠습니다.',
      formalRoman: 'Peurojekteu balpyoreul jinhaenghagetseumnida.',
      formalMeaning: 'Pembentangan projek akan dijalankan.',
      formalNote: '진행하다 (menjalankan) sesuai untuk pembentangan atau sesi rasmi.',
    },
    {
      keys: ['main', 'bermain', '놀다', '놀아', '놀자'],
      label: '놀다 (bermain / lepak)',
      banmalSentence: '주말에 놀자! 카페 갈래?',
      banmalRoman: 'Jumare nolja! Kape gallae?',
      banmalMeaning: 'Hujung minggu jom lepak/main! Nak pergi kafe tak?',
      banmalNote: '놀다 boleh bermaksud bermain atau lepak santai dengan kawan.',
      jondaemalSentence: '주말에 시간 괜찮으세요? 같이 차 마실래요?',
      jondaemalRoman: 'Jumare sigan gwaenchaneuseyo? Gachi cha masillaeyo?',
      jondaemalMeaning: 'Hujung minggu free tak? Nak minum teh sama?',
      jondaemalNote: 'Untuk senior atau kenalan baru, guna ajakan sopan berbanding 놀자.',
      formalSentence: '동아리 교류 활동이 예정되어 있습니다.',
      formalRoman: 'Dongari gyoryu hwaldongi yejeongdoeeo isseumnida.',
      formalMeaning: 'Aktiviti pertukaran kelab telah dijadualkan.',
      formalNote: 'Gunakan istilah rasmi seperti 교류 활동 untuk makluman formal.',
    },
    {
      keys: ['suka', '좋아하다', '좋아해', '좋아'],
      label: '좋아하다 (suka)',
      banmalSentence: '너 떡볶이 좋아해? 나도 완전 좋아!',
      banmalRoman: 'Neo tteokbokki joahae? Nado wanjeon joa!',
      banmalMeaning: 'Kau suka tteokbokki ke? Aku pun suka sangat!',
      banmalNote: '좋아해 sesuai untuk menyatakan minat atau suka secara santai.',
      jondaemalSentence: '한국 음식 좋아하세요? 어떤 메뉴 좋아하세요?',
      jondaemalRoman: 'Hanguk eumsik joahaseyo? Eotteon menyu joahaseyo?',
      jondaemalMeaning: 'Suka makanan Korea ke? Suka menu apa?',
      jondaemalNote: '좋아하세요 ialah bentuk sopan untuk bertanya tentang kegemaran seseorang.',
      formalSentence: '해당 프로그램에 많은 관심을 보여 주셔서 감사합니다.',
      formalRoman: 'Haedang peurogeuraeme maneun gwansimeul boyeo jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih kerana menunjukkan minat terhadap program ini.',
      formalNote: 'Gunakan frasa lebih formal dalam situasi rasmi.',
    },
    {
      keys: ['bantu', 'membantu', 'tolong', '돕다', '도와줘'],
      label: '돕다 (membantu)',
      banmalSentence: '이거 좀 도와줄 수 있어? 혼자 하기 어려워.',
      banmalRoman: 'Igeo jom dowajul su isseo? Honja hagi eoryeowo.',
      banmalMeaning: 'Boleh tolong sikit benda ni? Susah nak buat sorang.',
      banmalNote: '돕다 bertukar kepada 도와줘 / 도와줄 수 있어 bila meminta bantuan kawan.',
      jondaemalSentence: '혹시 제가 도와드릴 일이 있을까요?',
      jondaemalRoman: 'Hoksi jega dowadeuril iri isseulkkayo?',
      jondaemalMeaning: 'Kebetulan ada apa-apa yang saya boleh bantu?',
      jondaemalNote: '도와드리다 ialah bentuk sopan bila kita menawarkan bantuan.',
      formalSentence: '원활한 진행을 위해 적극 협조해 주시기 바랍니다.',
      formalRoman: 'Wonhwalhan jinhaengeul wihae jeokgeuk hyeopjohae jusigi baramnida.',
      formalMeaning: 'Mohon kerjasama aktif demi kelancaran pelaksanaan.',
      formalNote: '협조하다 (bekerjasama/membantu) sesuai untuk arahan atau surat rasmi.',
    },
    {
      keys: ['rehat', 'berehat', '쉬다', '쉬어', '휴식'],
      label: '쉬다 (berehat)',
      banmalSentence: '오늘 너무 고생했어, 좀 쉬어!',
      banmalRoman: 'Oneul neomu gosaenghaesseo, jom swieo!',
      banmalMeaning: 'Hari ni penat sangat dah, rehatlah sikit!',
      banmalNote: '쉬다 menjadi 쉬어 untuk memberi kata semangat secara santai.',
      jondaemalSentence: '잠시 쉬시면서 커피 한잔 하세요.',
      jondaemalRoman: 'Jamsi swisimyeonseo keopi hanjan haseyo.',
      jondaemalMeaning: 'Sambil rehat sekejap, minumlah secawan kopi.',
      jondaemalNote: '쉬시면서 menambah unsur hormat pada perbuatan berehat.',
      formalSentence: '오후 일정 전 휴식 시간을 갖겠습니다.',
      formalRoman: 'Ohu iljeong jeon hyusik siganeul gatgetseumnida.',
      formalMeaning: 'Kita akan mengambil waktu rehat sebelum jadual petang.',
      formalNote: 'Sesuai untuk jadual atau taklimat rasmi.',
    },
    {
      keys: ['lari', 'berlari', '달리다', '뛰다', '달려', '뛰어'],
      label: '달리다 / 뛰다 (berlari)',
      banmalSentence: '빨리 뛰어! 버스 놓치겠다!',
      banmalRoman: 'Ppalli ttwieo! Beoseu nochigetda!',
      banmalMeaning: 'Cepat lari! Nanti terlepas bas!',
      banmalNote: '뛰다 (berlari/melompat) bertukar kepada 뛰어 untuk arahan atau ajakan pantas secara santai.',
      jondaemalSentence: '조깅하러 자주 달리세요?',
      jondaemalRoman: 'Joginghareo jaju dalliseyo?',
      jondaemalMeaning: 'Selalu ke berlari untuk jogging?',
      jondaemalNote: '달리다 menjadi 달리세요 apabila ditambah -세요 untuk bertanya dengan sopan.',
      formalSentence: '안전한 이동을 위해 교내에서 뛰지 마십시오.',
      formalRoman: 'Anjeonhan idongeul wihae gyonaeeseo ttwiji masipsio.',
      formalMeaning: 'Demi keselamatan pergerakan, dilarang berlari di dalam kawasan kampus.',
      formalNote: 'Bentuk -지 마십시오 digunakan untuk larangan rasmi yang sopan.',
    },
    {
      keys: ['masak', 'memasak', '요리하다', '요리'],
      label: '요리하다 (memasak)',
      banmalSentence: '오늘 저녁 뭐 만들어? 내가 요리할까?',
      banmalRoman: 'Oneul jeonyeok mwo mandeureo? Naega yorihalkka?',
      banmalMeaning: 'Malam ni nak buat apa? Aku masak ke?',
      banmalNote: '요리하다 (memasak) menjadi 요리할까 (nak masak ke) untuk cadangan santai.',
      jondaemalSentence: '직접 요리하시는 걸 좋아하세요?',
      jondaemalRoman: 'Jikjeop yorihasineun geol joahaseyo?',
      jondaemalMeaning: 'Suka ke memasak sendiri?',
      jondaemalNote: 'Bentuk 요리하시는 menambah unsur hormat kepada orang yang disapa.',
      formalSentence: '조리 시 위생 수칙을 준수해 주시기 바랍니다.',
      formalRoman: 'Jori si wisaeng suchigeul junsuhae jusigi baramnida.',
      formalMeaning: 'Mohon mematuhi peraturan kebersihan semasa memasak.',
      formalNote: '조리하다 digunakan dalam panduan atau arahan rasmi.',
    },
    {
      keys: ['basuh', 'membasuh', 'cuci', 'mencuci', '씻다', '닦다'],
      label: '씻다 (membasuh / mencuci)',
      banmalSentence: '밥 먹기 전에 손 씻었어?',
      banmalRoman: 'Bap meokgi jeone son ssiseosseo?',
      banmalMeaning: 'Sebelum makan tadi dah basuh tangan?',
      banmalNote: '씻다 menjadi 씻었어 (dah basuh) dalam soalan santai.',
      jondaemalSentence: '잠시 손 씻고 오실래요?',
      jondaemalRoman: 'Jamsi son ssitgo osillaeyo?',
      jondaemalMeaning: 'Nak pergi basuh tangan sekejap dulu?',
      jondaemalNote: 'Akhiran -실래요 menjadikan ajakan lebih sopan dan lembut.',
      formalSentence: '식사 전 손을 깨끗이 씻어 주십시오.',
      formalRoman: 'Siksa jeon soneul kkaekkeusi ssiseo jusipsio.',
      formalMeaning: 'Sila basuh tangan dengan bersih sebelum makan.',
      formalNote: 'Sesuai untuk notis atau peraturan rasmi.',
    },
    {
      keys: ['duduk', '앉다', '앉아'],
      label: '앉다 (duduk)',
      banmalSentence: '여기 앉아! 자리 있어.',
      banmalRoman: 'Yeogi anja! Jari isseo.',
      banmalMeaning: 'Duduk kat sini! Ada tempat kosong.',
      banmalNote: '앉다 menjadi 앉아 untuk ajakan duduk secara santai.',
      jondaemalSentence: '편한 자리에 앉으세요.',
      jondaemalRoman: 'Pyeonhan jarie anjeuseyo.',
      jondaemalMeaning: 'Silakan duduk di tempat yang selesa.',
      jondaemalNote: '앉으세요 ialah bentuk hormat bagi menyuruh/menjemput duduk.',
      formalSentence: '지정된 좌석에 착석해 주시기 바랍니다.',
      formalRoman: 'Jijeongdoen jwaseoge chakseokhae jusigi baramnida.',
      formalMeaning: 'Mohon duduk di tempat duduk yang telah ditetapkan.',
      formalNote: '착석하다 digunakan dalam acara atau majlis rasmi.',
    },
    {
      keys: ['berdiri', 'bangun', '서다', '일어나다'],
      label: '일어나다 / 서다 (bangun / berdiri)',
      banmalSentence: '벌써 일어났어? 난 아직 누워 있어.',
      banmalRoman: 'Beolsseo ireonasseo? Nan ajik nuwo isseo.',
      banmalMeaning: 'Dah bangun ke? Aku masih baring lagi.',
      banmalNote: '일어나다 menjadi 일어났어 (dah bangun) dalam perbualan santai.',
      jondaemalSentence: '아침에 일찍 일어나셨어요?',
      jondaemalRoman: 'Achime iljjik ireonasyeosseoyo?',
      jondaemalMeaning: 'Awal bangun pagi tadi?',
      jondaemalNote: '일어나셨어요 menunjukkan sapaan sopan pada waktu pagi.',
      formalSentence: '모두 자리에서 일어나 주시기 바랍니다.',
      formalRoman: 'Modu jarieseo ireona jusigi baramnida.',
      formalMeaning: 'Mohon semua hadirin berdiri daripada tempat duduk.',
      formalNote: 'Sesuai untuk protokol atau arahan majlis rasmi.',
    },
    {
      keys: ['jalan', 'berjalan', '걷다', '걸어'],
      label: '걷다 (berjalan kaki)',
      banmalSentence: '여기까지 걸어왔어? 멀지 않아?',
      banmalRoman: 'Yeogikkaji georeowasseo? Meolji ana?',
      banmalMeaning: 'Jalan kaki sampai sini ke? Tak jauh ke?',
      banmalNote: '걷다 ialah kata kerja tak nalar (ㄷ-irregular) yang bertukar kepada 걸어 bila ditambah vokal.',
      jondaemalSentence: '천천히 걸어가시면 금방 도착해요.',
      jondaemalRoman: 'Cheoncheonhi georeogasimyeon geumbang dochakhaeyo.',
      jondaemalMeaning: 'Kalau berjalan santai, sekejap saja dah sampai.',
      jondaemalNote: '걸어가시면 memberi panduan arah dengan nada sopan.',
      formalSentence: '보행 시 주변 차량을 주의해 주십시오.',
      formalRoman: 'Bohaeng si jubyeon charyangeul juuihae jusipsio.',
      formalMeaning: 'Sila berhati-hati dengan kenderaan di sekitar semasa berjalan kaki.',
      formalNote: '보행 (pergerakan pejalan kaki) sesuai untuk makluman keselamatan rasmi.',
    },
    {
      keys: ['balik', 'pulang', '돌아가다', '돌아와'],
      label: '돌아가다 (balik / pulang)',
      banmalSentence: '언제 집에 가? 같이 돌아갈래?',
      banmalRoman: 'Eonje jibe ga? Gachi doragallae?',
      banmalMeaning: 'Bila nak balik rumah? Nak balik sama tak?',
      banmalNote: '돌아가다 menjadi 돌아갈래 (nak balik tak) untuk ajakan santai.',
      jondaemalSentence: '오늘 몇 시쯤 돌아가세요?',
      jondaemalRoman: 'Oneul myeot sijjeum doragaseyo?',
      jondaemalMeaning: 'Hari ni balik sekitar pukul berapa?',
      jondaemalNote: '돌아가세요 digunakan untuk bertanya waktu pulang secara sopan.',
      formalSentence: '안전하게 귀가하시기 바랍니다.',
      formalRoman: 'Anjeonhage gwigahasigi baramnida.',
      formalMeaning: 'Semoga selamat pulang ke rumah.',
      formalNote: '귀가하다 (pulang ke rumah) sesuai untuk penutup acara rasmi.',
    },
    {
      keys: ['jumpa', 'berjumpa', 'bertemu', '만나다', '만나'],
      label: '만나다 (berjumpa)',
      banmalSentence: '내일 몇 시에 만날까?',
      banmalRoman: 'Naeil myeot sie mannalkka?',
      banmalMeaning: 'Esok jumpa pukul berapa?',
      banmalNote: '만나다 menjadi 만날까 (nak jumpa ke) untuk berbincang waktu dengan rakan.',
      jondaemalSentence: '언제 한번 뵙고 싶어요.',
      jondaemalRoman: 'Eonje hanbeon boepgo sipeoyo.',
      jondaemalMeaning: 'Terasa nak berjumpa sekali bila-bila.',
      jondaemalNote: '뵙다 ialah bentuk sopan bagi 만나다 apabila merujuk kepada orang lebih tua/dihormati.',
      formalSentence: '담당자와 면담 일정을 조율하겠습니다.',
      formalRoman: 'Damdangjawa myeondam iljeongeul joyulhagetseumnida.',
      formalMeaning: 'Jadual pertemuan bersama pegawai berkenaan akan diselaraskan.',
      formalNote: '면담 (pertemuan/perbincangan rasmi) sesuai untuk urusan formal.',
    },
    {
      keys: ['tunggu', 'menunggu', '기다리다', '기다려'],
      label: '기다리다 (menunggu)',
      banmalSentence: '잠깐만 기다려! 금방 갈게.',
      banmalRoman: 'Jamkkanman gidaryeo! Geumbang galge.',
      banmalMeaning: 'Tunggu kejap! Kejap lagi aku sampai.',
      banmalNote: '기다리다 menjadi 기다려 untuk meminta rakan menunggu secara santai.',
      jondaemalSentence: '여기서 조금만 기다려 주세요.',
      jondaemalRoman: 'Yeogiseo jogeumman gidaryeo juseyo.',
      jondaemalMeaning: 'Tolong tunggu sebentar di sini ya.',
      jondaemalNote: '기다려 주세요 ialah permintaan sopan yang biasa digunakan.',
      formalSentence: '순서가 될 때까지 대기해 주시기 바랍니다.',
      formalRoman: 'Sunseoga doel ttaekkaji daegihae jusigi baramnida.',
      formalMeaning: 'Mohon menunggu sehingga giliran anda tiba.',
      formalNote: '대기하다 sesuai untuk giliran atau prosedur rasmi.',
    },
    {
      keys: ['buka', 'membuka', '열다', '열어'],
      label: '열다 (membuka)',
      banmalSentence: '창문 좀 열어줄래? 좀 덥다.',
      banmalRoman: 'Changmun jom yeoreojullae? Jom deopda.',
      banmalMeaning: 'Boleh tolong bukakan tingkap sikit? Panas sikitlah.',
      banmalNote: '열다 menjadi 열어줄래 untuk meminta rakan membuka sesuatu.',
      jondaemalSentence: '문 좀 열어주실 수 있어요?',
      jondaemalRoman: 'Mun jom yeoreojusil su isseoyo?',
      jondaemalMeaning: 'Boleh tolong bukakan pintu sekejap?',
      jondaemalNote: '열어주실 수 있어요 ialah bentuk sopan meminta bantuan.',
      formalSentence: '오전 9시에 정문을 개방합니다.',
      formalRoman: 'Ojeon 9sie jeongmuneul gaebanghamnida.',
      formalMeaning: 'Pintu utama dibuka pada pukul 9 pagi.',
      formalNote: '개방하다 sesuai untuk waktu operasi atau makluman rasmi.',
    },
    {
      keys: ['tutup', 'menutup', '닫다', '닫아'],
      label: '닫다 (menutup)',
      banmalSentence: '나갈 때 문 좀 닫아줘!',
      banmalRoman: 'Nagal ttae mun jom dadaJwo!',
      banmalMeaning: 'Masa keluar nanti tolong tutupkan pintu!',
      banmalNote: '닫다 menjadi 닫아줘 untuk arahan santai kepada rakan.',
      jondaemalSentence: '에어컨 때문에 문 닫아도 될까요?',
      jondaemalRoman: 'Eoeokeon ttaemune mun dadado doelkkayo?',
      jondaemalMeaning: 'Sebab ada aircond, boleh ke kalau tutup pintu?',
      jondaemalNote: '닫아도 될까요 sopan digunakan untuk meminta kebenaran.',
      formalSentence: '행사 종료 후 출입문을 폐쇄합니다.',
      formalRoman: 'Haengsa jongryo hu churimmuneul pyeswoehamnida.',
      formalMeaning: 'Pintu masuk akan ditutup selepas acara tamat.',
      formalNote: '폐쇄하다 sesuai untuk notis atau aturan rasmi.',
    },
    {
      keys: ['faham', 'memahami', '이해하다', '알다', '알아'],
      label: '이해하다 / 알다 (faham / tahu)',
      banmalSentence: '이해했어? 나도 이제 알았어!',
      banmalRoman: 'Ihaehaesseo? Nado ije arasseo!',
      banmalMeaning: 'Kau dah faham? Aku pun baru faham/tahu!',
      banmalNote: '알았어 digunakan secara santai untuk maksud "okay, aku faham/tahu".',
      jondaemalSentence: '설명하신 내용 잘 이해했어요.',
      jondaemalRoman: 'Seolmyeonghasin naeyong jal ihaehaesseoyo.',
      jondaemalMeaning: 'Saya faham dengan baik perkara yang diterangkan.',
      jondaemalNote: '설명하신 (yang diterangkan) menunjukkan rasa hormat kepada penutur.',
      formalSentence: '관련 내용을 충분히 숙지해 주시기 바랍니다.',
      formalRoman: 'Gwallyeon naeyongeul chungbunhi sukjihae jusigi baramnida.',
      formalMeaning: 'Mohon agar maklumat berkaitan difahami sepenuhnya.',
      formalNote: '숙지하다 sesuai untuk arahan atau prosedur rasmi.',
    },
    {
      keys: ['ingat', 'mengingat', '기억하다', '기억'],
      label: '기억하다 (mengingat)',
      banmalSentence: '그거 기억나? 우리 같이 갔었잖아.',
      banmalRoman: 'Geugeo gieongna? Uri gachi gasseotjana.',
      banmalMeaning: 'Ingat tak benda tu? Kita pernah pergi sama-sama dulu.',
      banmalNote: '기억나 (teringat ke?) sangat natural dalam perbualan santai.',
      jondaemalSentence: '혹시 약속 시간 기억하세요?',
      jondaemalRoman: 'Hoksi yaksok sigan gieokhaseyo?',
      jondaemalMeaning: 'Kebetulan ingat tak waktu janji temu?',
      jondaemalNote: '기억하세요 ialah bentuk sopan bertanya sama ada seseorang ingat.',
      formalSentence: '안내된 일정을 반드시 기억해 주시기 바랍니다.',
      formalRoman: 'Annaedoen iljeongeul bandeusi gieokhae jusigi baramnida.',
      formalMeaning: 'Mohon agar jadual yang dimaklumkan sentiasa diingati.',
      formalNote: 'Sesuai untuk peringatan atau makluman rasmi.',
    },
    {
      keys: ['panggil', 'memanggil', '부르다', '불러'],
      label: '부르다 (memanggil / menyanyi)',
      banmalSentence: '아까 누가 너 불렀어!',
      banmalRoman: 'Akka nuga neo bulleosseo!',
      banmalMeaning: 'Tadi ada orang panggil kau!',
      banmalNote: '부르다 ialah kata kerja tak nalar (ㅡ-irregular) yang menjadi 불렀어 pada kala lampau.',
      jondaemalSentence: '저 부르셨어요? 지금 갈게요!',
      jondaemalRoman: 'Jeo bureusyeosseoyo? Jigeum galgeyo!',
      jondaemalMeaning: 'Ada panggil saya ke? Saya datang sekarang!',
      jondaemalNote: '부르셨어요 ialah bentuk hormat bertanya jika dipanggil.',
      formalSentence: '호명되신 분은 앞으로 나와 주십시오.',
      formalRoman: 'Homyeongdoegin buneun apeuro nawa jusipsio.',
      formalMeaning: 'Sila tampil ke hadapan bagi nama yang dipanggil.',
      formalNote: '호명하다 sesuai untuk pengumuman atau majlis rasmi.',
    },
    {
      keys: ['naik', 'menaiki', '타다', '타', '버스', '지하철'],
      label: '타다 (menaiki)',
      banmalSentence: '몇 번 버스 탔어? 나도 그거 타.',
      banmalRoman: 'Myeot beon beoseu tasseo? Nado geugeo ta.',
      banmalMeaning: 'Naik bas nombor berapa tadi? Aku pun naik yang tu.',
      banmalNote: '타다 digunakan untuk menaiki kenderaan seperti bas, kereta, atau kereta api.',
      jondaemalSentence: '출근하실 때 보통 뭘 타세요?',
      jondaemalRoman: 'Chulgeunhasil ttae botong mwol taseyo?',
      jondaemalMeaning: 'Biasanya naik apa bila pergi kerja?',
      jondaemalNote: '타세요 ialah bentuk sopan bertanya cara perjalanan.',
      formalSentence: '승차 시 안전벨트를 착용해 주시기 바랍니다.',
      formalRoman: 'Seungcha si anjeonbelteureul chagyonghae jusigi baramnida.',
      formalMeaning: 'Sila pakai tali pinggang keledar semasa menaiki kenderaan.',
      formalNote: '승차하다 sesuai untuk makluman keselamatan atau pengangkutan rasmi.',
    },
  ];

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.result = this.buildResult('professor', '');
  }

  ngOnInit(): void {
    this.ensureChatlingWidget();
  }

  private ensureChatlingWidget(): void {
    if (!this.document.getElementById('chtl-script')) {
      const configScript = this.document.createElement('script');
      configScript.id = 'chtl-config-script';
      configScript.type = 'text/javascript';
      configScript.text = `window.chtlConfig = { chatbotId: "${this.chatlingId}" };`;
      this.document.body.appendChild(configScript);

      const embedScript = this.document.createElement('script');
      embedScript.id = 'chtl-script';
      embedScript.async = true;
      embedScript.type = 'text/javascript';
      embedScript.dataset['chatbotId'] = this.chatlingId;
      embedScript.src = 'https://chatling.ai/js/embed.js';
      this.document.body.appendChild(embedScript);
    }
  }

  setTab(tab: 'checker' | 'levels' | 'about'): void {
    this.activeTab = tab;
  }

  selectContext(contextId: ContextOption['id']): void {
    this.selectedContext = contextId;
  }

  selectHistoryItem(item: string): void {
    this.queryInput = item;
  }

  analyzeVerb(): void {
    const cleaned = this.queryInput.trim();
    if (cleaned) {
      this.recordSearch(cleaned);
    }
    this.result = this.buildResult(this.selectedContext, cleaned);
  }

  private recordSearch(term: string): void {
    const updated = [term, ...this.recentSearches.filter((item) => item.toLowerCase() !== term.toLowerCase())];
    this.recentSearches = updated.slice(0, 4);
  }

  private findVerbEntry(rawInput: string): VerbEntry | undefined {
    const text = rawInput.toLowerCase().trim();
    if (!text) {
      return undefined;
    }
    return this.verbBank.find((entry) => entry.keys.some((k) => text.includes(k.toLowerCase())));
  }

  private buildResult(context: ContextOption['id'], rawInput: string): PragmaticResult {
    const matched = this.findVerbEntry(rawInput);

    if (context === 'friend') {
      if (matched) {
        return {
          registerBadge: 'Banmal',
          targetStyle: 'Banmal (반말 — Santai & Mesra)',
          koreanExample: matched.banmalSentence,
          romanization: matched.banmalRoman,
          meaning: matched.banmalMeaning,
          explanation:
            'Dengan kenalan rapat atau rakan sebaya yang dah selesa, bentuk Banmal lebih semula jadi dan tak buat suasana rasa formal sangat.',
          verbNote: matched.banmalNote,
        };
      }
      return {
        registerBadge: 'Banmal',
        targetStyle: 'Banmal (반말 — Santai & Mesra)',
        koreanExample: rawInput ? `이거 "${rawInput}" 어떻게 해?` : '오늘 뭐 해? 심심해!',
        romanization: rawInput ? `Igeo "${rawInput}" eotteoke hae?` : 'Oneul mwo hae? Simsimhae!',
        meaning: rawInput ? `Yang ni "${rawInput}" buat macam mana?` : 'Hari ni buat apa? Bosan ni!',
        explanation:
          'Untuk kenalan rapat, gunakan bentuk ayat santai tanpa -요 supaya perbualan kedengaran selamba dan dekat.',
        verbNote:
          'Cuba taip kata kerja seperti makan, minum, pergi, datang, tidur, belajar, baca, tulis, dengar, cakap, tanya, beli, beri, buat, main, suka, bantu, rehat, lari, masak, duduk, atau balik.',
      };
    }

    if (context === 'formal') {
      if (matched) {
        return {
          registerBadge: 'Jondaemal',
          targetStyle: 'Jondaemal (존댓말 — Rasmi & Teratur)',
          koreanExample: matched.formalSentence,
          romanization: matched.formalRoman,
          meaning: matched.formalMeaning,
          explanation:
            'Dalam situasi rasmi seperti pembentangan, mesyuarat atau urusan formal, ayat disusun lebih kemas dan berstruktur.',
          verbNote: matched.formalNote,
        };
      }
      return {
        registerBadge: 'Jondaemal',
        targetStyle: 'Jondaemal (존댓말 — Rasmi & Teratur)',
        koreanExample: rawInput ? `"${rawInput}" 관련하여 문의드립니다.` : '안내해 주셔서 감사합니다.',
        romanization: rawInput ? `"${rawInput}" gwallyeonhayeo munuideurimnida.` : 'Annaehae jusyeoseo gamsahamnida.',
        meaning: rawInput ? `Mohon pertanyaan berkaitan "${rawInput}".` : 'Terima kasih atas penerangan yang diberikan.',
        explanation:
          'Sesuai untuk konteks rasmi, e-mel akademik, atau tugasan formal supaya nada bahasa kekal profesional.',
        verbNote:
          'Pilih kosa kata atau akhiran rasmi (-습니다/-ㅂ니까) mengikut kesesuaian situasi.',
      };
    }

    const isStranger = context === 'stranger';
    if (matched) {
      return {
        registerBadge: 'Jondaemal',
        targetStyle: isStranger
          ? 'Jondaemal (존댓말 — Sopan & Berhati-hati)'
          : 'Jondaemal (존댓말 — Sopan & Hormat)',
        koreanExample: matched.jondaemalSentence,
        romanization: matched.jondaemalRoman,
        meaning: matched.jondaemalMeaning,
        explanation: isStranger
          ? 'Bila berurusan dengan kenalan baru, Jondaemal membantu jaga adab dan bina tanggapan awal yang sopan.'
          : 'Bila bercakap dengan pensyarah atau senior, Jondaemal penting untuk mengekalkan rasa hormat dan sopan santun.',
        verbNote: matched.jondaemalNote,
      };
    }

    return {
      registerBadge: 'Jondaemal',
      targetStyle: isStranger
        ? 'Jondaemal (존댓말 — Sopan & Berhati-hati)'
        : 'Jondaemal (존댓말 — Sopan & Hormat)',
      koreanExample: rawInput
        ? isStranger
          ? `혹시 "${rawInput}" 어떻게 할까요?`
          : `교수님, "${rawInput}" 어떻게 하면 좋을까요?`
        : isStranger
          ? '안녕하세요, 처음 뵙겠습니다!'
          : '교수님, 지금 질문해도 괜찮을까요?',
      romanization: rawInput
        ? isStranger
          ? `Hoksi "${rawInput}" eotteoke halkkayo?`
          : `Gyosunim, "${rawInput}" eotteoke hamyeon joeulkkayo?`
        : isStranger
          ? 'Annyeonghaseyo, cheoeum boepgesseumnida!'
          : 'Gyosunim, jigeum jilmunhaedo gwaenchaneulkkayo?',
      meaning: rawInput
        ? isStranger
          ? `Maaf, "${rawInput}" eloknya macam mana ya?`
          : `Pensyarah, untuk "${rawInput}" eloknya macam mana ya?`
        : isStranger
          ? 'Hai, selamat berkenalan!'
          : 'Pensyarah, bolehkah saya bertanya sekarang?',
      explanation: isStranger
        ? 'Untuk kenalan baru, Jondaemal ialah pilihan paling selamat dan mesra.'
        : 'Untuk pensyarah atau senior, guna Jondaemal supaya hormat terjaga.',
      verbNote:
        'Cuba masukkan kata kerja dasar seperti makan, minum, pergi, datang, tidur, belajar, baca, tulis, dengar, cakap, tanya, beli, beri, buat, main, suka, bantu, rehat, lari, masak, duduk, atau balik.',
    };
  }
}
