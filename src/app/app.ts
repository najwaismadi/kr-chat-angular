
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
      keys: ['makan', '먹다', '먹어', '밥', '음료'],
      label: '먹다 (makan)',
      banmalSentence: '너 밥 먹었어? 같이 먹을래?',
      banmalRoman: 'Neo bap meogeosseo? Gachi meogeullae?',
      banmalMeaning: 'Kau dah makan? Nak makan sama tak?',
      banmalNote: 'Kata dasar 먹다 berubah kepada 먹었어 (dah makan) dan 먹을래 (nak makan tak) untuk ajakan santai.',
      jondaemalSentence: '식사하셨어요? 같이 식사하실래요?',
      jondaemalRoman: 'Siksahasyeosseoyo? Gachi siksahasillaeyo?',
      jondaemalMeaning: 'Sudah makan? Nak makan bersama ke?',
      jondaemalNote: 'Untuk orang lebih tua atau pensyarah/kenalan baru, gunakan 식사하다 atau bentuk hormat -어요/-아요 (atau 드세요 / 식사하세요).',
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
      jondaemalNote: 'Bentuk 드시다 / 드세요 digunakan sebagai kata hormat bagi minum/makan untuk individu yang dihormati.',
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
      jondaemalNote: 'Kata hormat untuk tidur ialah 주무시다 / 주무세요 (jumuseyo) apabila merujuk kepada orang lebih tua/dihormati.',
      formalSentence: '휴식 시간을 안내해 드리겠습니다.',
      formalRoman: 'Hyusik siganeul annaehae deurigetseumnida.',
      formalMeaning: 'Waktu rehat akan dimaklumkan.',
      formalNote: 'Gunakan gaya rasmi -습니다 untuk pengumuman atau jadual.',
    },
    {
      keys: ['bangun tidur', 'bangun', '일어나다', '일어나', '일어났어'],
      label: '일어나다 (bangun tidur)',
      banmalSentence: '벌써 일어났어? 난 아직 누워 있어.',
      banmalRoman: 'Beolsseo ireonasseo? Nan ajik nuwo isseo.',
      banmalMeaning: 'Dah bangun tidur ke? Aku masih baring lagi.',
      banmalNote: 'Kata dasar 일어나다 menjadi 일어나 / 일어났어 dalam perbualan santai.',
      jondaemalSentence: '아침에 일찍 일어나셨어요? 일어나세요!',
      jondaemalRoman: 'Achime iljjik ireonasyeosseoyo? Ireonaseyo!',
      jondaemalMeaning: 'Awal bangun tidur pagi tadi? Silakan bangun!',
      jondaemalNote: 'Bentuk 일어나세요 / 일어나셨어요 menunjukkan sapaan sopan dan hormat.',
      formalSentence: '모두 자리에서 일어나 주시기 바랍니다.',
      formalRoman: 'Modu jarieseo ireona jusigi baramnida.',
      formalMeaning: 'Mohon semua hadirin bangun daripada tempat duduk.',
      formalNote: 'Sesuai untuk protokol atau arahan majlis rasmi.',
    },
    {
      keys: ['buat', 'membuat', 'lakukan', '하다', '해', '했어'],
      label: '하다 (buat / lakukan)',
      banmalSentence: '오늘 뭐 해? 같이 과제 할래?',
      banmalRoman: 'Oneul mwo hae? Gachi gwaje hallae?',
      banmalMeaning: 'Hari ni buat apa? Nak buat assignment sama tak?',
      banmalNote: '하다 menjadi 해 (buat) atau 할래 (nak buat tak) dalam pertuturan santai.',
      jondaemalSentence: '지금 뭐 하고 계세요? 바쁘세요?',
      jondaemalRoman: 'Jigeum mwo hago gyeseyo? Bappeuseyo?',
      jondaemalMeaning: 'Sekarang tengah buat apa? Sibuk ke?',
      jondaemalNote: 'Gunakan -고 계세요 / 하세요 untuk bertanya aktiviti seseorang secara sopan.',
      formalSentence: '프로젝트 발표를 진행하겠습니다.',
      formalRoman: 'Peurojekteu balpyoreul jinhaenghagetseumnida.',
      formalMeaning: 'Pembentangan projek akan dijalankan.',
      formalNote: '진행하다 (menjalankan) sesuai untuk pembentangan atau sesi rasmi.',
    },
    {
      keys: ['belajar', '공부하다', '공부', '시험'],
      label: '공부하다 (belajar)',
      banmalSentence: '시험 공부했어? 나 아직 못 했어.',
      banmalRoman: 'Siheom gongbuhaesseo? Na ajik mot haesseo.',
      banmalMeaning: 'Kau dah study untuk exam? Aku belum buat lagi.',
      banmalNote: '공부하다 (belajar) menjadi 공부했어 / 공부해 untuk soalan santai.',
      jondaemalSentence: '한국어 공부 열심히 하고 계세요?',
      jondaemalRoman: 'Hangugeo gongbu yeolsimhi hago gyeseyo?',
      jondaemalMeaning: 'Sedang tekun belajar bahasa Korea ke?',
      jondaemalNote: 'Bentuk -고 계세요 / 공부하세요 ialah ungkapan hormat bagi belajar atau sedang melakukan sesuatu.',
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
      jondaemalNote: 'Akhiran -세요 (일하세요) mengekalkan nada sopan dan menghargai.',
      formalSentence: '업무 진행 상황을 보고드리겠습니다.',
      formalRoman: 'Eommu jinhaeng sanghwangeul bogodeurigetseumnida.',
      formalMeaning: 'Status pelaksanaan tugasan akan dilaporkan.',
      formalNote: 'Gunakan -겠습니다 untuk penyataan rasmi dalam mesyuarat atau laporan.',
    },
    {
      keys: ['lihat', 'tengok', 'tonton', '보다', '봐', '드라마', '영화'],
      label: '보다 (lihat / tonton)',
      banmalSentence: '이 드라마 봤어? 진짜 재밌어!',
      banmalRoman: 'I deurama bwasseo? Jinjja jaemisseo!',
      banmalMeaning: 'Kau dah tengok drama ni? Memang best gila!',
      banmalNote: '보다 (lihat/tonton) bertukar kepada 봐 / 봤어 dalam ayat santai.',
      jondaemalSentence: '이 자료 한번 봐주실 수 있어요? 보세요!',
      jondaemalRoman: 'I jaryo hanbeon bwajusil su isseoyo? Boseyo!',
      jondaemalMeaning: 'Boleh tolong lihat/semak bahan ni sekali? Silakan tengok!',
      jondaemalNote: 'Bentuk 보세요 / -아/어 주시다 digunakan bila meminta atau menyuruh melihat dengan sopan.',
      formalSentence: '제시된 자료를 검토해 주시기 바랍니다.',
      formalRoman: 'Jesidoen jaryoreul geomtohae jusigi baramnida.',
      formalMeaning: 'Mohon agar bahan yang dikemukakan dapat disemak.',
      formalNote: 'Frasa -기 바랍니다 sangat sesuai untuk arahan atau permohonan rasmi.',
    },
    {
      keys: ['dengar', '듣다', '들어', '음악', '노래'],
      label: '듣다 (dengar)',
      banmalSentence: '이 노래 들어봤어? 요즘 자주 들어.',
      banmalRoman: 'I norae deureobwasseo? Yojeum jaju deureo.',
      banmalMeaning: 'Kau pernah dengar lagu ni? Kebelakangan ni selalu aku dengar.',
      banmalNote: '듣다 ialah kata kerja tak nalar (ㄷ-irregular) yang bertukar kepada 들어 bila ditambah vokal.',
      jondaemalSentence: '제 말씀 잘 들으세요? 잘 들리세요?',
      jondaemalRoman: 'Je malsseum jal deureuseyo? Jal deulliseyo?',
      jondaemalMeaning: 'Dengar baik-baik ya? Jelas tak kedengaran?',
      jondaemalNote: 'Gunakan 들으세요 / 들리세요 dan -세요 untuk nada yang beradab.',
      formalSentence: '발표를 경청해 주셔서 대단히 감사합니다.',
      formalRoman: 'Balpyoreul gyeongcheonghae jusyeoseo daedanhi gamsahamnida.',
      formalMeaning: 'Sangat berterima kasih kerana sudi mendengar pembentangan ini.',
      formalNote: '경청하다 (mendengar dengan teliti) sesuai untuk ucapan atau pembentangan rasmi.',
    },
    {
      keys: ['cakap', 'bercakap', 'beritahu', 'berbicara', '말하다', '말해', '얘기'],
      label: '말하다 (bercakap / beritahu)',
      banmalSentence: '무슨 말이야? 다시 말해줘.',
      banmalRoman: 'Museun mariya? Dasi malhaejwo.',
      banmalMeaning: 'Maksud kau apa? Cuba cakap/beritahu sekali lagi.',
      banmalNote: '말하다 (bercakap/beritahu) menjadi 말해 / 말해줘 dalam gaya santai.',
      jondaemalSentence: '천천히 말씀해 주시면 더 잘 이해할 수 있어요.',
      jondaemalRoman: 'Cheoncheonhi malsseumhae jusimyeon deo jal ihaehal su isseoyo.',
      jondaemalMeaning: 'Kalau cakap perlahan sikit, saya lebih mudah faham.',
      jondaemalNote: '말씀하시다 / 말씀하세요 ialah bentuk hormat bagi 말하다.',
      formalSentence: '핵심 내용을 간략히 말씀드리겠습니다.',
      formalRoman: 'Haeksim naeyongeul gallyakhi malsseumdeurigetseumnida.',
      formalMeaning: 'Isi utama akan disampaikan secara ringkas.',
      formalNote: '말씀드리다 sesuai apabila bercakap kepada pihak yang dihormati atau audiens rasmi.',
    },
    {
      keys: ['baca', '읽다', '읽어', '책'],
      label: '읽다 (baca)',
      banmalSentence: '이 책 읽어봤어? 나한테 빌려줄래?',
      banmalRoman: 'I chaek ilgeobwasseo? Nahante billyeojullae?',
      banmalMeaning: 'Kau pernah baca buku ni? Boleh pinjamkan kat aku tak?',
      banmalNote: '읽다 (baca) menjadi 읽어 / 읽어봤어 dalam gaya santai.',
      jondaemalSentence: '안내문 읽어보셨어요? 궁금한 점 있으세요?',
      jondaemalRoman: 'Annaemun ilgeobosyeosseoyo? Gunggeumhan jeom isseuseyo?',
      jondaemalMeaning: 'Sudah baca notis/panduan? Ada apa-apa yang nak ditanya?',
      jondaemalNote: 'Gunakan 읽으세요 / 읽어보셨어요 untuk menyuruh atau bertanya tentang membaca secara sopan.',
      formalSentence: '공지 사항을 끝까지 읽어 주십시오.',
      formalRoman: 'Gongji sahangeul kkeutkkaji ilgeo jusipsio.',
      formalMeaning: 'Sila baca pengumuman sehingga selesai.',
      formalNote: 'Bentuk -십시오 ialah arahan rasmi yang sopan.',
    },
    {
      keys: ['tulis', 'guna', 'menulis', '쓰다', '써', '메모'],
      label: '쓰다 (tulis / guna)',
      banmalSentence: '노트에 메모 써놨어? 나도 좀 보여줘.',
      banmalRoman: 'Noteue memo sseonwasseo? Nado jom boyeojwo.',
      banmalMeaning: 'Kau dah tulis nota kat buku? Tunjuk kat aku sikit.',
      banmalNote: '쓰다 (tulis/guna) menjadi 써 / 써놨어 dalam perbualan santai.',
      jondaemalSentence: '이름이랑 연락처 쓰세요? 적어주실 수 있어요?',
      jondaemalRoman: 'Ireumirang yeollakcheo sseuseyo? Jeogeojusil su isseoyo?',
      jondaemalMeaning: 'Silakan tulis nama dan nombor telefon?',
      jondaemalNote: '쓰세요 / 적어주실 수 있어요 kedengaran sopan dan lembut.',
      formalSentence: '신청서를 정확히 작성해 주시기 바랍니다.',
      formalRoman: 'Sincheongseoreul jeonghwakhi jakseonghae jusigi baramnida.',
      formalMeaning: 'Sila lengkapkan borang permohonan dengan tepat.',
      formalNote: '작성하다 (mengisi/menulis borang) lebih tepat untuk situasi rasmi.',
    },
    {
      keys: ['beli', '사다', '사', '샀어'],
      label: '사다 (beli)',
      banmalSentence: '이거 어디서 샀어? 나도 사고 싶어.',
      banmalRoman: 'Igeo eodiseo sasseo? Nado sago sipeo.',
      banmalMeaning: 'Kau beli ni kat mana? Aku pun nak beli.',
      banmalNote: '사다 (beli) menjadi 사 / 샀어 dalam ayat santai.',
      jondaemalSentence: '선물 준비하셨어요? 어디서 사세요?',
      jondaemalRoman: 'Seonmul junbihasyeosseoyo? Eodiseo saseyo?',
      jondaemalMeaning: 'Sudah sediakan hadiah? Beli kat mana?',
      jondaemalNote: '사세요 / 사셨어요 menambah nuansa hormat pada tindakan membeli.',
      formalSentence: '필요한 물품을 구매 완료했습니다.',
      formalRoman: 'Piryohan mulpumeul gumae wallyohaetseumnida.',
      formalMeaning: 'Barang keperluan telah selesai dibeli.',
      formalNote: '구매하다 (membeli/memperoleh) sering dipakai dalam konteks rasmi atau urusan.',
    },
    {
      keys: ['jual', '팔다', '팔아', '팔았어'],
      label: '팔다 (jual)',
      banmalSentence: '그 자전거 아직 팔아? 나 살까?',
      banmalRoman: 'Geu jajeongeo ajik para? Na salkka?',
      banmalMeaning: 'Basikal tu masih jual lagi ke? Aku beli ke?',
      banmalNote: '팔다 (jual) menjadi 팔아 dalam perbualan santai.',
      jondaemalSentence: '이 책도 파세요? 가격 좀 알려주세요.',
      jondaemalRoman: 'I chaekdo paseyo? Gagyeok jom allyeojuseyo.',
      jondaemalMeaning: 'Buku ni pun dijual ke? Tolong beritahu harga sikit.',
      jondaemalNote: 'Bentuk 파세요 menambah rasa hormat apabila bertanya kepada penjual atau orang yang dihormati.',
      formalSentence: '공식 기념품은 지정 매장에서 판매합니다.',
      formalRoman: 'Gongsik ginyeompumeun jijeong maejangeseo panmaehamnida.',
      formalMeaning: 'Cenderamata rasmi dijual di kedai yang ditetapkan.',
      formalNote: '판매하다 digunakan dalam pengumuman atau urusan rasmi.',
    },
    {
      keys: ['beri', 'bagi', '주다', '줘'],
      label: '주다 (beri)',
      banmalSentence: '펜 좀 빌려줄래? 아니면 하나만 줘.',
      banmalRoman: 'Pen jom billyeojullae? Animyeon hanaman jwo.',
      banmalMeaning: 'Boleh pinjam pen tak? Atau bagilah satu je.',
      banmalNote: '주다 (beri) menjadi 줘 (bagi) dalam ayat santai.',
      jondaemalSentence: '도움 주셔서 정말 감사해요! 주세요!',
      jondaemalRoman: 'Doum jusyeoseo jeongmal gamsahaeyo! Juseyo!',
      jondaemalMeaning: 'Terima kasih banyak sebab dah bantu! Tolong berikan ya!',
      jondaemalNote: 'Bentuk 주세요 / 드리다 digunakan bila meminta atau memberi dengan sopan.',
      formalSentence: '귀중한 의견을 주셔서 감사합니다.',
      formalRoman: 'Gwijunghan uigyeoneul jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih atas pandangan yang amat bernilai.',
      formalNote: 'Sesuai untuk maklum balas rasmi atau penghargaan profesional.',
    },
    {
      keys: ['terima', '받다', '받아', '받았어'],
      label: '받다 (terima)',
      banmalSentence: '문자 받았어? 나 방금 받았어.',
      banmalRoman: 'Munja badasseo? Na banggeum badasseo.',
      banmalMeaning: 'Kau dah terima mesej? Aku baru je terima.',
      banmalNote: '받다 (terima) bertukar kepada 받아 / 받았어 dalam ayat santai.',
      jondaemalSentence: '초대장 받으셨어요? 잘 받으세요!',
      jondaemalRoman: 'Chodaejang badeusyeosseoyo? Jal badeuseyo!',
      jondaemalMeaning: 'Sudah terima kad jemputan? Silakan terima dengan baik!',
      jondaemalNote: 'Bentuk 받으세요 / 받으셨어요 digunakan untuk menghormati orang yang disapa.',
      formalSentence: '서류를 정상적으로 접수받았습니다.',
      formalRoman: 'Seoryureul jeongsangjeogeuro jeopsubadatseumnida.',
      formalMeaning: 'Dokumen telah diterima secara teratur.',
      formalNote: 'Sesuai untuk urusan rasmi atau pejabat.',
    },
    {
      keys: ['jumpa', 'berjumpa', 'bertemu', '만나다', '만나'],
      label: '만나다 (jumpa)',
      banmalSentence: '내일 몇 시에 만날까? 만나!',
      banmalRoman: 'Naeil myeot sie mannalkka? Manna!',
      banmalMeaning: 'Esok jumpa pukul berapa? Jumpa ya!',
      banmalNote: '만나다 menjadi 만나 / 만날까 untuk berbincang waktu dengan rakan.',
      jondaemalSentence: '언제 한번 뵙고 싶어요. 내일 만나세요?',
      jondaemalRoman: 'Eonje hanbeon boepgo sipeoyo. Naeil mannaseyo?',
      jondaemalMeaning: 'Terasa nak berjumpa sekali bila-bila. Esok berjumpa ke?',
      jondaemalNote: '만나세요 / 뵙다 ialah bentuk sopan bagi 만나다 apabila merujuk kepada orang lebih tua/dihormati.',
      formalSentence: '담당자와 면담 일정을 조율하겠습니다.',
      formalRoman: 'Damdangjawa myeondam iljeongeul joyulhagetseumnida.',
      formalMeaning: 'Jadual pertemuan bersama pegawai berkenaan akan diselaraskan.',
      formalNote: '면담 (pertemuan/perbincangan rasmi) sesuai untuk urusan formal.',
    },
    {
      keys: ['berpisah', 'pisah', '헤어지다', '헤어져'],
      label: '헤어지다 (berpisah)',
      banmalSentence: '벌써 헤어져? 아쉽다.',
      banmalRoman: 'Beolsseo heeojyeo? Aswipda.',
      banmalMeaning: 'Dah berpisah ke? Sayangnya.',
      banmalNote: '헤어지다 (berpisah) menjadi 헤어져 dalam pertuturan santai.',
      jondaemalSentence: '오늘 여기서 헤어지세요? 조심히 가세요.',
      jondaemalRoman: 'Oneul yeogiseo heeojiseyo? Josimhi gaseyo.',
      jondaemalMeaning: 'Berpisah di sini hari ni ke? Hati-hati jalan ya.',
      jondaemalNote: '헤어지세요 digunakan untuk menyuruh atau bertanyakan perpisahan secara sopan.',
      formalSentence: '행사를 마치고 해산하겠습니다.',
      formalRoman: 'Haengsareul machigo haesanhagetseumnida.',
      formalMeaning: 'Setelah majlis selesai, kita akan bersurai.',
      formalNote: 'Sesuai untuk penutupan program atau acara rasmi.',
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
      keys: ['berdiri', '서다', '서'],
      label: '서다 (berdiri)',
      banmalSentence: '왜 거기 서 있어? 이리 와!',
      banmalRoman: 'Wae geogi seo isseo? Iri wa!',
      banmalMeaning: 'Kenapa berdiri kat situ? Mari sini!',
      banmalNote: '서다 (berdiri) bertukar kepada 서 dalam gaya santai.',
      jondaemalSentence: '잠시 앞에 서세요? 사진 찍어드릴게요.',
      jondaemalRoman: 'Jamsi ape seoseyo? Sajin jjigeodeurilgeyo.',
      jondaemalMeaning: 'Berdiri di depan sekejap ya? Saya tolong ambilkan gambar.',
      jondaemalNote: '서세요 ialah bentuk sopan bagi 서다.',
      formalSentence: '출입문 앞에 서 계시지 마십시오.',
      formalRoman: 'Churimmun ape seo gyesiji masipsio.',
      formalMeaning: 'Mohon tidak berdiri di hadapan pintu masuk.',
      formalNote: 'Sesuai untuk makluman atau aturan rasmi.',
    },
    {
      keys: ['jalan', 'berjalan', 'berjalan kaki', '걷다', '걸어'],
      label: '걷다 (berjalan kaki)',
      banmalSentence: '여기까지 걸어왔어? 멀지 않아?',
      banmalRoman: 'Yeogikkaji georeowasseo? Meolji ana?',
      banmalMeaning: 'Jalan kaki sampai sini ke? Tak jauh ke?',
      banmalNote: '걷다 ialah kata kerja tak nalar (ㄷ-irregular) yang bertukar kepada 걸어 bila ditambah vokal.',
      jondaemalSentence: '천천히 걸으시면 금방 도착해요.',
      jondaemalRoman: 'Cheoncheonhi georeusimyeon geumbang dochakhaeyo.',
      jondaemalMeaning: 'Kalau berjalan kaki santai, sekejap saja dah sampai.',
      jondaemalNote: '걸으세요 / 걸으시면 memberi panduan dengan nada sopan.',
      formalSentence: '보행 시 주변 차량을 주의해 주십시오.',
      formalRoman: 'Bohaeng si jubyeon charyangeul juuihae jusipsio.',
      formalMeaning: 'Sila berhati-hati dengan kenderaan di sekitar semasa berjalan kaki.',
      formalNote: '보행 (pergerakan pejalan kaki) sesuai untuk makluman keselamatan rasmi.',
    },
    {
      keys: ['lari', 'berlari', 'melompat', '달리다', '뛰다', '달려', '뛰어'],
      label: '뛰다 (berlari / melompat)',
      banmalSentence: '빨리 뛰어! 버스 놓치겠다!',
      banmalRoman: 'Ppalli ttwieo! Beoseu nochigetda!',
      banmalMeaning: 'Cepat lari! Nanti terlepas bas!',
      banmalNote: '뛰다 (berlari/melompat) bertukar kepada 뛰어 untuk arahan atau ajakan pantas secara santai.',
      jondaemalSentence: '아침에 뛰세요? 운동 자주 하세요?',
      jondaemalRoman: 'Achime ttwiseoyo? Undong jaju haseyo?',
      jondaemalMeaning: 'Awal pagi berlari ke? Selalu bersenam ke?',
      jondaemalNote: '뛰다 menjadi 뛰세요 apabila ditambah -세요 untuk bertanya dengan sopan.',
      formalSentence: '안전한 이동을 위해 교내에서 뛰지 마십시오.',
      formalRoman: 'Anjeonhan idongeul wihae gyonaeeseo ttwiji masipsio.',
      formalMeaning: 'Demi keselamatan pergerakan, dilarang berlari di dalam kawasan kampus.',
      formalNote: 'Bentuk -지 마십시오 digunakan untuk larangan rasmi yang sopan.',
    },
    {
      keys: ['naik', 'kenderaan', '타다', '타', '버스', '지하철'],
      label: '타다 (naik kenderaan)',
      banmalSentence: '몇 번 버스 타? 같이 타자!',
      banmalRoman: 'Myeot beon beoseu ta? Gachi taja!',
      banmalMeaning: 'Naik bas nombor berapa? Jom naik sama!',
      banmalNote: '타다 (naik kenderaan) bertukar kepada 타 dalam pertuturan santai.',
      jondaemalSentence: '지하철 타고 오세요? 타세요?',
      jondaemalRoman: 'Jihacheol tago oseyo? Taseyo?',
      jondaemalMeaning: 'Naik MRT/subway ke? Silakan naik!',
      jondaemalNote: '타세요 ialah bentuk hormat bagi 타다.',
      formalSentence: '출발 전 안전벨트를 착용해 주시기 바랍니다.',
      formalRoman: 'Chulbal jeon anjeonbelteureul chagyonghae jusigi baramnida.',
      formalMeaning: 'Mohon memakai tali pinggang keledar sebelum bertolak.',
      formalNote: 'Sesuai untuk arahan keselamatan rasmi.',
    },
    {
      keys: ['turun', '내리다', '내려'],
      label: '내리다 (turun)',
      banmalSentence: '다음 역에서 내려! 여기야.',
      banmalRoman: 'Daeum yeogeseo naeryeo! Yeogiya.',
      banmalMeaning: 'Turun kat stesen depan! Kat sinilah.',
      banmalNote: '내리다 (turun) menjadi 내려 dalam gaya santai.',
      jondaemalSentence: '이번 정류장에서 내리세요?',
      jondaemalRoman: 'Ibeon jeongnyujangeseo naeriseyo?',
      jondaemalMeaning: 'Turun di perhentian kali ni ke?',
      jondaemalNote: '내리세요 ialah bentuk sopan bagi 내리다.',
      formalSentence: '하차하실 때 발밑을 조심해 주십시오.',
      formalRoman: 'Hachahasil ttae balmiteul josimhae jusipsio.',
      formalMeaning: 'Sila berhati-hati memandang pijakan kaki ketika turun.',
      formalNote: '하차하다 digunakan dalam pengumuman rasmi.',
    },
    {
      keys: ['buka', '열다', '열어', '문'],
      label: '열다 (buka)',
      banmalSentence: '창문 좀 열어! 너무 더워.',
      banmalRoman: 'Changmun jom yeoreo! Neomu deowo.',
      banmalMeaning: 'Bukalah tingkap sikit! Panas sangat.',
      banmalNote: '열다 (buka) bertukar kepada 열어 dalam perbualan santai.',
      jondaemalSentence: '문 좀 여세요? 제가 열어드릴까요?',
      jondaemalRoman: 'Mun jom yeoseyo? Jega yeoreodeurilkkayo?',
      jondaemalMeaning: 'Buka pintu sikit ya? Nak saya tolong bukakan?',
      jondaemalNote: '여세요 ialah bentuk hormat bagi 열다.',
      formalSentence: '오전 9시에 행사장을 개장합니다.',
      formalRoman: 'Ojeon 9sie haengsajangeul gaejanghamnida.',
      formalMeaning: 'Tapak acara akan dibuka pada jam 9 pagi.',
      formalNote: '개장하다 / 개방하다 sesuai untuk makluman rasmi.',
    },
    {
      keys: ['tutup', '닫다', '닫아'],
      label: '닫다 (tutup)',
      banmalSentence: '문 닫아! 에어컨 틀었어.',
      banmalRoman: 'Mun dada! Eokeon teureosseo.',
      banmalMeaning: 'Tutup pintu! Dah pasang aircond.',
      banmalNote: '닫다 (tutup) bertukar kepada 닫아 dalam pertuturan santai.',
      jondaemalSentence: '나갈 때 문 닫으세요? 닫아주세요.',
      jondaemalRoman: 'Nagal ttae mun dadeuseyo? Dadajuseyo.',
      jondaemalMeaning: 'Tutup pintu masa keluar ya? Tolong tutupkan.',
      jondaemalNote: '닫으세요 ialah bentuk sopan bagi 닫다.',
      formalSentence: '업무 종료 후 출입문을 폐쇄합니다.',
      formalRoman: 'Eommu jongryo hu churimmuneul pyoeswaehamnida.',
      formalMeaning: 'Pintu masuk akan ditutup selepas tamat waktu urusan.',
      formalNote: 'Sesuai untuk notis rasmi atau pejabat.',
    },
    {
      keys: ['tahu', '알다', '알아', '알았어'],
      label: '알다 (tahu)',
      banmalSentence: '그 사실 알아? 나 알았어!',
      banmalRoman: 'Geu sasil ara? Na arasseo!',
      banmalMeaning: 'Kau tahu fakta tu? Aku dah tahu!',
      banmalNote: '알다 (tahu) bertukar kepada 알아 / 알았어 dalam perbualan santai.',
      jondaemalSentence: '그 방법 아세요? 잘 아시는군요!',
      jondaemalRoman: 'Geu bangbeop aseyo? Jal asineungunyo!',
      jondaemalMeaning: 'Tahu cara tu ke? Pandai/tahu betul ya!',
      jondaemalNote: '아세요 ialah bentuk hormat bagi 알다.',
      formalSentence: '관련 내용을 숙지해 주시기 바랍니다.',
      formalRoman: 'Gwallyeon naeyongeul sukjihae jusigi baramnida.',
      formalMeaning: 'Mohon agar maklumat berkaitan dapat difahami dan diketahui.',
      formalNote: '숙지하다 sesuai untuk arahan atau memo rasmi.',
    },
    {
      keys: ['tidak tahu', 'tak tahu', '모르다', '몰라', '몰랐어'],
      label: '모르다 (tidak tahu)',
      banmalSentence: '난 진짜 몰라! 너는 알아?',
      banmalRoman: 'Nan jinjja molla! Neoneun ara?',
      banmalMeaning: 'Aku betul-betul tak tahu! Kau tahu ke?',
      banmalNote: '모르다 (tidak tahu) bertukar kepada 몰라 dalam ayat santai.',
      jondaemalSentence: '혹시 그 일정 모르세요? 제가 확인해 볼게요.',
      jondaemalRoman: 'Hoksi geu iljeong moreuseyo? Jega hwaginhae bolgeyo.',
      jondaemalMeaning: 'Kebetulan tak tahu jadual tu ke? Saya semakkan.',
      jondaemalNote: '모르세요 ialah bentuk hormat bagi 모르다.',
      formalSentence: '미확인 사항은 추후 공지하겠습니다.',
      formalRoman: 'Mihwagin sahangeun chuhu gongjihagetseumnida.',
      formalMeaning: 'Perkara yang belum pasti akan dimaklumkan kemudian.',
      formalNote: 'Sesuai untuk penyataan rasmi.',
    },
    {
      keys: ['bertanya', 'tanya', '묻다', '물어', '여쭙다'],
      label: '묻다 (tanya)',
      banmalSentence: '뭐 물어볼 게 있어? 왜 물었어?',
      banmalRoman: 'Mwo mureobol ge isseo? Wae mureosseo?',
      banmalMeaning: 'Ada benda nak tanya ke? Kenapa tanya?',
      banmalNote: '묻다 (tanya) bertukar kepada 물어 bila ditambah vokal dalam gaya santai.',
      jondaemalSentence: '한 가지만 물으세요? 여쭤봐도 될까요?',
      jondaemalRoman: 'Han gajiman mureuseyo? Yeojjwobwado doelkkayo?',
      jondaemalMeaning: 'Nak tanya satu perkara je ke? Boleh saya tanyakan?',
      jondaemalNote: '물으세요 / 여쭙다 digunakan untuk bertanya dengan sopan dan beradab.',
      formalSentence: '문의 사항은 담당 부서로 문의해 주십시오.',
      formalRoman: 'Munui sahangeun damdang buseoro munuihae jusipsio.',
      formalMeaning: 'Sebarang pertanyaan sila ajukan kepada bahagian berkaitan.',
      formalNote: '문의하다 sesuai untuk urusan atau notis rasmi.',
    },
    {
      keys: ['jawab', 'menjawab', '대답하다', '대답해', '대답'],
      label: '대답하다 (jawab)',
      banmalSentence: '왜 대답 안 해? 빨리 대답해!',
      banmalRoman: 'Wae daedap an hae? Ppalli daedaphae!',
      banmalMeaning: 'Kenapa tak jawab? Cepat jawab!',
      banmalNote: '대답하다 (jawab) menjadi 대답해 dalam gaya santai.',
      jondaemalSentence: '질문에 대답하세요? 편하게 말씀하세요.',
      jondaemalRoman: 'Jilmune daedaphaseyo? Pyeonhage malsseumhaseyo.',
      jondaemalMeaning: 'Menjawab soalan ke? Silakan jawab dengan tenang.',
      jondaemalNote: '대답하세요 ialah bentuk hormat bagi 대답하다.',
      formalSentence: '제출된 질의에 성실히 답변드리겠습니다.',
      formalRoman: 'Jechuldoen jiruie seongsilhi dapbyeondeurigetseumnida.',
      formalMeaning: 'Soalan yang dikemukakan akan dijawab dengan sebaiknya.',
      formalNote: '답변드리다 sesuai untuk jawapan rasmi atau formal.',
    },
    {
      keys: ['suka', '좋아하다', '좋아해', '좋아', '음료'],
      label: '좋아하다 (suka)',
      banmalSentence: '너 무슨 음료 좋아해? 나도 완전 좋아!',
      banmalRoman: 'Neo museun eumnyo joahae? Nado wanjeon joa!',
      banmalMeaning: 'Awak suka minuman apa? Aku pun suka sangat!',
      banmalNote: '좋아해 sesuai untuk menyatakan atau bertanya minat secara santai.',
      jondaemalSentence: '교수님, 어떤 음료를 좋아하세요?',
      jondaemalRoman: 'Gyosunim, eotteon eumnyoreul joahaseyo?',
      jondaemalMeaning: 'Profesor, minuman apa yang profesor suka?',
      jondaemalNote: '좋아하세요 ialah bentuk sopan untuk bertanya tentang kegemaran seseorang.',
      formalSentence: '해당 프로그램에 많은 관심을 보여 주셔서 감사합니다.',
      formalRoman: 'Haedang peurogeuraeme maneun gwansimeul boyeo jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih kerana menunjukkan minat terhadap program ini.',
      formalNote: 'Gunakan frasa lebih formal dalam situasi rasmi.',
    },
    {
      keys: ['tidak suka', 'benci', '싫어하다', '싫어해', '싫어'],
      label: '싫어하다 (tidak suka / benci)',
      banmalSentence: '너 매운 거 싫어해? 난 진짜 싫어.',
      banmalRoman: 'Neo maeun geo sireohae? Nan jinjja sireo.',
      banmalMeaning: 'Kau tak suka makanan pedas ke? Aku memang tak suka.',
      banmalNote: '싫어하다 menjadi 싫어 / 싫어해 dalam perbualan santai.',
      jondaemalSentence: '시끄러운 소리 싫어하세요?',
      jondaemalRoman: 'Sikkeureoun sori sireohaseyo?',
      jondaemalMeaning: 'Tak suka bunyi bising ke?',
      jondaemalNote: '싫어하세요 ialah bentuk hormat bagi 싫어하다.',
      formalSentence: '불편을 드린 점 사과드립니다.',
      formalRoman: 'Bulpyeoneul deurin jeom sagwadeurimnida.',
      formalMeaning: 'Kami memohon maaf atas kesulitan yang timbul.',
      formalNote: 'Dalam situasi rasmi, elakkan kata kasar dan gunakan ungkapan yang beradab.',
    },
    {
      keys: ['sayang', 'cinta', '사랑하다', '사랑해', '사랑'],
      label: '사랑하다 (sayang / cinta)',
      banmalSentence: '가족들 정말 사랑해! 너도 알지?',
      banmalRoman: 'Gajokdeul jeongmal saranghae! Neodo alji?',
      banmalMeaning: 'Sayang sangat kat keluarga! Kau pun tahu kan?',
      banmalNote: '사랑하다 menjadi 사랑해 dalam ungkapan santai atau mesra.',
      jondaemalSentence: '부모님께 늘 감사하고 사랑하세요?',
      jondaemalRoman: 'Bumonimkke neul gamsahago saranghaseyo?',
      jondaemalMeaning: 'Sentiasa bersyukur dan menyayangi ibu bapa ke?',
      jondaemalNote: '사랑하세요 ialah bentuk hormat bagi 사랑하다.',
      formalSentence: '공동체를 아끼고 사랑하는 마음을 나눕니다.',
      formalRoman: 'Gongdongcheoreul akkigo saranghaneun maeumeul nanumnida.',
      formalMeaning: 'Kita berkongsi rasa sayang dan prihatin terhadap komuniti.',
      formalNote: 'Sesuai untuk ucapan atau penyataan rasmi.',
    },
    {
      keys: ['ketawa', 'senyum', '웃다', '웃어', '웃었어'],
      label: '웃다 (ketawa / senyum)',
      banmalSentence: '왜 그렇게 웃어? 뭐 재밌는 일 있어?',
      banmalRoman: 'Wae geureoke useo? Mwo jaeminneun il isseo?',
      banmalMeaning: 'Kenapa ketawa/senyum macam tu? Ada benda kelakar ke?',
      banmalNote: '웃다 (ketawa/senyum) bertukar kepada 웃어 dalam gaya santai.',
      jondaemalSentence: '밝게 웃으세요? 좋은 일 있으세요?',
      jondaemalRoman: 'Balkge useuseyo? Joeun il isseuseyo?',
      jondaemalMeaning: 'Tersenyum ceria ya? Ada berita gembira ke?',
      jondaemalNote: '웃으세요 ialah bentuk hormat bagi 웃다.',
      formalSentence: '환한 미소로 맞이해 주셔서 감사합니다.',
      formalRoman: 'Hwanhan misoro majihae jusyeoseo gamsahamnida.',
      formalMeaning: 'Terima kasih kerana menyambut dengan senyuman yang mesra.',
      formalNote: 'Sesuai untuk penyambutan rasmi.',
    },
    {
      keys: ['menangis', '울다', '울어', '울었어'],
      label: '울다 (menangis)',
      banmalSentence: '왜 울어? 무슨 일 있었어?',
      banmalRoman: 'Wae ure? Museun il isseosseo?',
      banmalMeaning: 'Kenapa menangis? Ada apa-apa berlaku ke?',
      banmalNote: '울다 (menangis) bertukar kepada 울어 dalam gaya santai.',
      jondaemalSentence: '너무 마음 쓰지 마세요, 우세요?',
      jondaemalRoman: 'Neomu maeum sseuji maseyo, useyo?',
      jondaemalMeaning: 'Jangan terlalu bersedih ya, menangis ke?',
      jondaemalNote: '우세요 ialah bentuk hormat bagi 울다 (ㄹ-irregular digugurkan sebelum -세요).',
      formalSentence: '감동적인 순간에 많은 이들이 눈물을 보였습니다.',
      formalRoman: 'Gamdongjeogin sungane maneun ideuri nunmureul boyeotseumnida.',
      formalMeaning: 'Ramai yang menitiskan air mata pada detik yang menyentuh hati.',
      formalNote: 'Sesuai untuk laporan atau penceritaan rasmi.',
    },
    {
      keys: ['tinggal', 'hidup', '살다', '살아', '살아있어'],
      label: '살다 (tinggal / hidup)',
      banmalSentence: '너 지금 어디 살아? 기숙사에 살아?',
      banmalRoman: 'Neo jigeum eodi sara? Gisuksae sara?',
      banmalMeaning: 'Kau sekarang tinggal kat mana? Tinggal kat kolej ke?',
      banmalNote: '살다 (tinggal/hidup) bertukar kepada 살아 dalam gaya santai.',
      jondaemalSentence: '우움(UUM) 근처에 사세요?',
      jondaemalRoman: 'Uum geuncheoe saseyo?',
      jondaemalMeaning: 'Tinggal di kawasan berhampiran UUM ke?',
      jondaemalNote: '사세요 ialah bentuk hormat bagi 살다 (ㄹ digugurkan sebelum -세요).',
      formalSentence: '본 지역에 거주하는 학생들을 대상으로 합니다.',
      formalRoman: 'Bon jiyeoge geojujeohaneun haksaengdeureul daesangeuro hamnida.',
      formalMeaning: 'Program ini ditujukan kepada pelajar yang menetap di kawasan ini.',
      formalNote: '거주하다 / menetap sesuai untuk makluman rasmi.',
    },
    {
      keys: ['mati', 'meninggal', '죽다', '죽어', '돌아가시다'],
      label: '죽다 (mati)',
      banmalSentence: '게임 캐릭터가 죽었어! 다시 시작하자.',
      banmalRoman: 'Geim kaerikteoga jugeosseo! Dasi sijakhaja.',
      banmalMeaning: 'Watak game dah mati! Jom mula semula.',
      banmalNote: '죽다 (mati) menjadi 죽어 / 죽었어 dalam pertuturan santai.',
      jondaemalSentence: '할아버지께서는 작년에 돌아가셨어요.',
      jondaemalRoman: 'Harabeojikkeseoneun jangnyeone doragasyeosseoyo.',
      jondaemalMeaning: 'Datuk telah meninggal dunia tahun lalu.',
      jondaemalNote: 'Untuk manusia yang dihormati, gunakan 돌아가시다 / 돌아가셨어요 (meninggal dunia) dan elakkan 죽다.',
      formalSentence: '고인의 명복을 빕니다.',
      formalRoman: 'Goinui myeongbogeul bimnida.',
      formalMeaning: 'Semoga roh arwah dicucuri rahmat / bersemadi dengan aman.',
      formalNote: 'Gunakan ungkapan takziah rasmi untuk situasi formal.',
    },
    {
      keys: ['membuat', 'memasak', 'buat', '만들다', '만들어', '만들었어'],
      label: '만들다 (membuat / memasak)',
      banmalSentence: '이거 네가 만들었어? 맛있겠다!',
      banmalRoman: 'Igeo nega mandeureosseo? Masitgetda!',
      banmalMeaning: 'Kau yang buat/masak ni? Nampak sedap!',
      banmalNote: '만들다 menjadi 만들어 / 만들었어 dalam gaya santai.',
      jondaemalSentence: '직접 만드세요? 정말 정성이 담겼네요.',
      jondaemalRoman: 'Jikjeop mandeuseyo? Jeongmal jeongseongi damgyeonneyo.',
      jondaemalMeaning: 'Buat sendiri ke? Memang penuh ketelitian.',
      jondaemalNote: '만드세요 ialah bentuk hormat bagi 만들다.',
      formalSentence: '발표 자료를 사전 제작했습니다.',
      formalRoman: 'Balpyo jaryoreul sajeon jejakhaetseumnida.',
      formalMeaning: 'Bahan pembentangan telah disediakan terlebih dahulu.',
      formalNote: '제작하다 sesuai untuk urusan atau pembentangan rasmi.',
    },
    {
      keys: ['masak', 'memasak', '요리하다', '요리'],
      label: '요리하다 (memasak)',
      banmalSentence: '오늘 저녁 뭐 만들어? 내가 요리할까?',
      banmalRoman: 'Oneul jeonyeok mwo mandeureo? Naega yorihalkka?',
      banmalMeaning: 'Malam ni nak buat apa? Aku masak ke?',
      banmalNote: '요리하다 (memasak) menjadi 요리해 / 요리할까 untuk cadangan santai.',
      jondaemalSentence: '직접 요리하시는 걸 좋아하세요? 요리하세요?',
      jondaemalRoman: 'Jikjeop yorihasineun geol joahaseyo? Yorihaseyo?',
      jondaemalMeaning: 'Suka ke memasak sendiri? Sedang memasak ke?',
      jondaemalNote: 'Bentuk 요리하세요 menambah unsur hormat kepada orang yang disapa.',
      formalSentence: '조리 시 위생 수칙을 준수해 주시기 바랍니다.',
      formalRoman: 'Jori si wisaeng suchigeul junsuhae jusigi baramnida.',
      formalMeaning: 'Mohon mematuhi peraturan kebersihan semasa memasak.',
      formalNote: '조리하다 digunakan dalam panduan atau arahan rasmi.',
    },
    {
      keys: ['mengemas', 'membersih', 'bersih', '청소하다', '청소해', '청소'],
      label: '청소하다 (mengemas / membersih)',
      banmalSentence: '방 청소했어? 나 오늘 청소해야 돼.',
      banmalRoman: 'Bang cheongsohaesseo? Na oneul cheongsohaeya dwae.',
      banmalMeaning: 'Kau dah kemas bilik? Aku hari ni kena bersihkan.',
      banmalNote: '청소하다 menjadi 청소해 / 청소했어 dalam gaya santai.',
      jondaemalSentence: '지금 교실 청소하세요? 수고하세요!',
      jondaemalRoman: 'Jigeum gyosil cheongsohaseyo? Sugohaseyo!',
      jondaemalMeaning: 'Sekarang mengemas/membersih bilik kelas ke? Terima kasih!',
      jondaemalNote: '청소하세요 ialah bentuk hormat bagi 청소하다.',
      formalSentence: '행사 종료 후 구역을 정리 및 청소하겠습니다.',
      formalRoman: 'Haengsa jongryo hu guyeogeul jeongni mich cheongsohagetseumnida.',
      formalMeaning: 'Kawasan akan dikemas dan dibersihkan selepas acara tamat.',
      formalNote: 'Sesuai untuk arahan atau laporan rasmi.',
    },
    {
      keys: ['tunggu', 'menunggu', '기다리다', '기다려', '기다렸어'],
      label: '기다리다 (tunggu)',
      banmalSentence: '잠깐만 기다려! 금방 갈게.',
      banmalRoman: 'Jamkkanman gidaryeo! Geumbang galge.',
      banmalMeaning: 'Tunggu sekejap je! Aku cepat pergi.',
      banmalNote: '기다리다 bertukar kepada 기다려 dalam gaya santai.',
      jondaemalSentence: '잠시만 기다리세요? 곧 모실게요.',
      jondaemalRoman: 'Jamsiman gidariseyo? Got mosilgeyo.',
      jondaemalMeaning: 'Sila tunggu sekejap ya? Sebentar lagi saya jemput/bawa.',
      jondaemalNote: '기다리세요 ialah bentuk hormat bagi 기다리다.',
      formalSentence: '순번이 될 때까지 대기해 주시기 바랍니다.',
      formalRoman: 'Sunbeoni doel ttaekkaji daegihae jusigi baramnida.',
      formalMeaning: 'Mohon menunggu sehingga giliran anda dipanggil.',
      formalNote: '대기하다 sesuai untuk urusan atau pengumuman rasmi.',
    },
    {
      keys: ['bantu', 'membantu', 'tolong', '도와주다', '도와줘', '돕다'],
      label: '도와주다 (tolong / bantu)',
      banmalSentence: '이거 좀 도와줄 수 있어? 도와줘!',
      banmalRoman: 'Igeo jom dowajul su isseo? Dowajwo!',
      banmalMeaning: 'Boleh tolong sikit benda ni? Tolonglah!',
      banmalNote: '도와주다 bertukar kepada 도와줘 bila meminta tolong kawan.',
      jondaemalSentence: '혹시 제가 도와드릴까요? 도와주세요!',
      jondaemalRoman: 'Hoksi jega dowadeurilkkayo? Dowajuseyo!',
      jondaemalMeaning: 'Kebetulan boleh saya bantu? Tolong bantu ya!',
      jondaemalNote: '도와주세요 / 도와드리다 ialah bentuk sopan bagi membantu.',
      formalSentence: '원활한 진행을 위해 적극 협조해 주시기 바랍니다.',
      formalRoman: 'Wonhwalhan jinhaengeul wihae jeokgeuk hyeopjohae jusigi baramnida.',
      formalMeaning: 'Mohon kerjasama aktif demi kelancaran pelaksanaan.',
      formalNote: '협조하다 sesuai untuk arahan atau urusan rasmi.',
    },
    {
      keys: ['rehat', 'berehat', '쉬다', '쉬어', '휴식'],
      label: '쉬다 (berehat)',
      banmalSentence: '오늘 너무 고생했어, 좀 쉬어!',
      banmalRoman: 'Oneul neomu gosaenghaesseo, jom swieo!',
      banmalMeaning: 'Hari ni penat sangat dah, rehatlah sikit!',
      banmalNote: '쉬다 menjadi 쉬어 untuk memberi kata semangat secara santai.',
      jondaemalSentence: '잠시 쉬시면서 쉬세요!',
      jondaemalRoman: 'Jamsi swisimyeonseo swiseyo!',
      jondaemalMeaning: 'Sambil berehat sekejap, silakan berehat!',
      jondaemalNote: '쉬세요 menambah unsur hormat pada perbuatan berehat.',
      formalSentence: '오후 일정 전 휴식 시간을 갖겠습니다.',
      formalRoman: 'Ohu iljeong jeon hyusik siganeul gatgetseumnida.',
      formalMeaning: 'Kita akan mengambil waktu rehat sebelum jadual petang.',
      formalNote: 'Sesuai untuk jadual atau taklimat rasmi.',
    },
  ];

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.result = this.buildResult('makan', 'professor');
  }

  ngOnInit(): void {
    this.loadChatlingWidget();
  }

  setTab(tab: 'checker' | 'levels' | 'about'): void {
    this.activeTab = tab;
  }

  selectContext(ctxId: ContextOption['id']): void {
    this.selectedContext = ctxId;
  }

  selectHistoryItem(item: string): void {
    this.queryInput = item;
  }

  analyzeVerb(): void {
    const cleaned = this.queryInput.trim();
    const target = cleaned || this.recentSearches[0] || 'makan';

    this.pushRecentSearch(target);
    this.result = this.buildResult(target, this.selectedContext);
  }

  private pushRecentSearch(term: string): void {
    const normalized = term.toLowerCase();
    const filtered = this.recentSearches.filter((item) => item.toLowerCase() !== normalized);
    this.recentSearches = [term, ...filtered].slice(0, 4);
  }

  private buildResult(rawInput: string, context: ContextOption['id']): PragmaticResult {
    const normalized = rawInput.trim().toLowerCase();
    const matched = this.verbBank.find((entry) =>
      entry.keys.some((key) => normalized.includes(key.toLowerCase()) || key.toLowerCase().includes(normalized))
    );

    const entry = matched ?? this.verbBank[0];

    if (context === 'friend') {
      return {
        registerBadge: 'Banmal',
        targetStyle: 'Kenalan Rapat (Santai / Banmal)',
        koreanExample: entry.banmalSentence,
        romanization: entry.banmalRoman,
        meaning: entry.banmalMeaning,
        explanation:
          'Sesuai untuk rakan rapat atau orang yang sebaya dan sudah mesra. Gaya Banmal kedengaran semula jadi dan tidak kekok antara kawan.',
        verbNote: entry.banmalNote,
      };
    }

    if (context === 'formal') {
      return {
        registerBadge: 'Jondaemal',
        targetStyle: 'Situasi Formal (Rasmi / Beradab)',
        koreanExample: entry.formalSentence,
        romanization: entry.formalRoman,
        meaning: entry.formalMeaning,
        explanation:
          'Sesuai untuk pembentangan, majlis rasmi, pengumuman atau urusan profesional yang memerlukan bahasa yang tertib dan berstruktur.',
        verbNote: entry.formalNote,
      };
    }

    if (context === 'stranger') {
      return {
        registerBadge: 'Jondaemal',
        targetStyle: 'Kenalan Baru (Sopan / -아요/-어요)',
        koreanExample: entry.jondaemalSentence,
        romanization: entry.jondaemalRoman,
        meaning: entry.jondaemalMeaning,
        explanation:
          'Apabila baru berkenalan, gaya sopan Jondaemal membantu menjaga batas hormat dan memberi kesan pertama yang baik.',
        verbNote: entry.jondaemalNote,
      };
    }

    return {
      registerBadge: 'Jondaemal',
      targetStyle: 'Pensyarah atau Senior (Hormat / Jondaemal)',
      koreanExample: entry.jondaemalSentence,
      romanization: entry.jondaemalRoman,
      meaning: entry.jondaemalMeaning,
      explanation:
        'Berbual dengan pensyarah atau senior memerlukan gaya sopan Jondaemal. Mengelakkan Banmal membantu menjaga adab dan hormat.',
      verbNote: entry.jondaemalNote,
    };
  }

  private loadChatlingWidget(): void {
    const win = this.document.defaultView as (Window & { chtlConfig?: { chatbotId: string } }) | null;
    if (!win) {
      return;
    }

    win.chtlConfig = { chatbotId: this.chatlingId };

    const existingScript = this.document.getElementById('chatling-embed-script');
    if (existingScript) {
      return;
    }

    const script = this.document.createElement('script');
    script.id = 'chatling-embed-script';
    script.src = 'https://chatling.ai/js/embed.js';
    script.async = true;
    script.dataset['chatbotId'] = this.chatlingId;

    this.document.body.appendChild(script);
  }
}
