import type {Guide, GuideSlug} from './index';

export const tr: Record<GuideSlug, Guide> = {
  'loyalty-program-cost': {
    title: 'Sadakat programının maliyeti nasıl hesaplanır? Örnekli hesap',
    description: 'Üye cirosu, puan değeri ve harcanan puan oranıyla sadakat programının yıllık maliyetini hesaplayın. Örnek hesap ve Ino Loyalty\'de bakacağınız rakamlar.',
    h1: 'Sadakat programının maliyeti nasıl hesaplanır?',
    answer: 'Üyelere yaptığınız yıllık satışı puanın satışa oranıyla, çıkan tutarı da harcanmasını beklediğiniz puan oranıyla çarpın. Kampanya puanlarını ve platform ücretini ekleyin. 50 milyon TL üye cirosu, %2 puan ve %65 harcama oranıyla puanların yıllık maliyeti 650.000 TL olur. Programınız çalışmaya başladıktan sonra tahmininizi gerçek rakamlarla karşılaştırın. Tryino\'nun sadakat platformu Ino Loyalty\'de üyelerdeki puana ve TL karşılığına tek ekrandan bakabilirsiniz.',
    sections: [
      {h: 'Hesap için dört sayı', blocks: [
        {p: 'İlki satış raporunuzda var. İkinci ve üçüncü sizin kararınız. Sonuncusu, program bir süre çalışana kadar tahmin olarak kalacak.'},
        {table: {head: ['Bilgi', 'Örnek'], rows: [
          ['Üyelere yapılan yıllık satış', '50.000.000 TL'],
          ['Kazanılan puan', 'Her 10 TL için 1 puan'],
          ['Puanın değeri', '100 puan 20 TL'],
          ['Harcanan puanların oranı', '%65'],
        ]}},
        {p: 'Üye cirosuna yalnız programa katılacak müşterileri koyun. Henüz programınız yoksa siparişlerin ne kadarının üye girişiyle ya da telefon numarasıyla yapıldığına bakabilirsiniz.'},
      ]},
      {h: 'Hesaplama', blocks: [
        {ol: [
          'Yılda verilen puan: 50.000.000 / 10 = 5.000.000 puan.',
          'Hepsi harcanırsa değeri: 5.000.000 × 0,20 TL = 1.000.000 TL. Bu, üye cirosunun %2\'si.',
          '%65\'i harcanırsa: 650.000 TL.',
        ]},
        {p: 'Kalan %35, süresi dolan ya da kullanılmayan hesaplarda duran puanlardır. Bütçeyi düşük bir harcama oranına güvenerek kurmayın. Puanların az harcanması size ucuza geliyor gibi görünse de müşterinin programdan pek bir şey almadığına işaret.'},
        {p: '650.000 TL, kasada yaptığınız indirimin tutarı. Müşteri puanı zaten alacağı bir üründe kullandıysa size maliyeti de bu kadardır. Puan sayesinde fazladan bir ürün aldıysa maliyetiniz o ürünün alış fiyatına yaklaşır.'},
      ]},
      {h: 'Bütçede sık unutulanlar', blocks: [
        {ul: [
          'Kampanya puanları. İki kat puan verdiğiniz hafta sonunda, kampanyaya giren sepetlerin puan maliyeti de iki katına çıkar. Her kampanyaya bir bütçe sınırı koyun.',
          'Hoş geldin ve doğum günü puanları. 10.000 yeni üyeye 250\'şer puan, yukarıdaki değerle 500.000 TL eder. Puanı ilk alışverişten sonra vermek bu tutarı düşürür.',
          'Platform ücreti, mağaza ve kasa bağlantısı, gönderdiğiniz SMS\'ler.',
          'Kampanyaları hazırlayan ve müşterilerin puan sorularını yanıtlayan ekibin zamanı.',
        ]},
      ]},
      {h: 'Program kendini ne zaman karşılar?', blocks: [
        {p: 'Maliyeti brüt kâr oranınıza bölün. %40 brüt kârla çalışıyorsanız 650.000 / 0,40 = 1.625.000 TL ek satış gerekir. Bu, üye cirosunun %3,25\'i. Platform ve kampanya giderlerini de aynı hesaba katın.'},
        {p: 'Bu ek satışın gelip gelmediğini üyelerle üye olmayanları karşılaştırarak göremezsiniz. Programa ilk katılanlar genellikle zaten en çok alışveriş yapan müşterilerdir. Bunun yerine üyelerin küçük bir bölümünü kampanyanın dışında bırakın ve iki grubun alışverişini karşılaştırın.'},
      ]},
      {h: 'Henüz harcanmamış puanlar', blocks: [
        {p: 'Üyelerin hesabındaki puan, ileride vereceğiniz bir indirimdir. Her ay üç şeye bakın: üyelerde kaç puan var, bunun TL karşılığı ne kadar, önümüzdeki 30 ve 90 günde ne kadarının süresi dolacak. TFRS 15 uygulayan firmalarda bu puanlar genellikle satış gelirinin bir kısmının ertelenmesini gerektirir. Puan değerini ve geçerlilik süresini belirlemeden önce mali müşavirinizle konuşun.'},
        {shot: 'economy', alt: 'Ino Console puan ekonomisi ekranı: üyelerdeki puan, yükümlülük, kazanılan ve harcanan puan, süresi dolacak puanlar'},
        {p: 'Ino Loyalty\'de bu rakamlar Puan ekonomisi ekranında, isterseniz CSV olarak indirebilirsiniz. Görseldeki sayılar bir demo firmaya ait.'},
      ]},
    ],
    faq: [
      ['Puan oranı yüzde kaç olmalı?', 'Kâr marjınızdan geriye doğru gidin. Yılda karşılayabileceğiniz tutarı üye cirosuna bölün, sonra ortalama bir siparişin kaç TL\'lik puan kazandırdığına bakın. 500 TL\'lik alışverişten 2 TL kazanan müşteri bunu fark etmeyebilir.'],
      ['Puanların süresi dolmalı mı?', 'Süre koymanızı öneririz. Birikecek yükümlülük sınırlı kalıyor, üyenin de geri gelmek için bir sebebi oluyor. "Kazandıktan 12 ay sonra biter" anlatması kolay bir kural. Puan bitmeden önce üyeye haber verin.'],
      ['Puanın değerini sonradan değiştirebilir miyiz?', 'Değiştirebilirsiniz, fakat düşürdüğünüzde üyenin kazandığı bir şeyi azaltmış olursunuz. Düşük bir oranla başlayıp kampanyalarla artırmak daha az sorun çıkarır.'],
    ],
  },

  'one-points-balance': {
    title: 'Mağaza ve e-ticarette ortak puan sistemi nasıl kurulur?',
    description: 'Mağazada kazanılan puanı internette harcatmak için gerekenler: müşteriyi tanıma, kasa bağlantısı, internetsiz satış ve denemeler. Ino Loyalty\'den örneklerle.',
    h1: 'Mağaza ve e-ticarette ortak puan nasıl kurulur?',
    answer: 'Puan bakiyesini tek bir yerde tutmanız ve hem online mağazanın hem de kasaların bakiyeyi oradan sorması gerekir. Bunun için müşteriyi iki tarafta da tanıyacağınız bir bilgiye, her sistemden bir bağlantıya ve kasa internetsiz kaldığında ne yapılacağına dair bir kurala ihtiyacınız var. Tryino\'nun sadakat platformu Ino Loyalty\'de mağazanızı ve kasalarınızı aynı bakiyeye bağlayabilirsiniz.',
    sections: [
      {h: 'Müşteriyi nasıl tanıyacaksınız?', blocks: [
        {p: 'En pratik bilgi cep telefonu numarası. Müşteri ezbere bilir, kasada söyleyebilir. Üyelik sırasında SMS ile doğrulayın, yoksa yanlış yazılan bir rakam yüzünden puan başkasına gider.'},
        {p: 'Başlamadan önce müşteri listenizde iki kez geçen kişilere bakın. Aynı kişi bir kez e-ticaret sitesinden, bir kez de mağaza kartından kaydedilmiş olabilir. Bu kayıtları önce birleştirin. Sonraya bırakırsanız puanları da birleştirmeniz gerekir.'},
      ]},
      {h: 'Kasalar nasıl bağlanacak?', blocks: [
        {table: {head: ['', 'Kasa satış sırasında sorar', 'Kasa geceleri dosya gönderir'], rows: [
          ['Puan kazanma', 'Hemen', 'Ertesi gün'],
          ['Mağazada puan harcama', 'Var', 'Yalnız üye için önceden ayrılan puan kadar'],
          ['Kasada kampanya indirimi', 'Var', 'Yalnız kasanın kendi uygulayabildiği kurallar'],
          ['Kasa tarafında gereken iş', 'Kasa yazılımı API çağırır', 'Günlük satış dosyası; birçok kasada zaten bulunur'],
        ]}},
        {p: 'Önce gece dosyasıyla başlayıp üyelerin puan toplamasını sağlayabilir, kasada harcamayı sonradan ekleyebilirsiniz. Bu yolu seçerseniz mağaza ekibine dünkü alışverişin puanının bu sabah görüneceğini anlatın. En çok bu sorulacak.'},
      ]},
      {h: 'Bağlantı kesildiğinde ne olacak?', blocks: [
        {p: 'Kasa satışa devam etmeli, biriken satışları bağlantı geldiğinde gerçek satış saatiyle göndermeli. Pazar günü yapılan satış sisteme pazartesi ulaşsa bile pazar gününün kampanyasından yararlanmalı, saat bu yüzden gerekli.'},
        {p: 'Puan harcamak biraz daha zor, çünkü aynı puan iki kasada birden kullanılabilir. Ino Loyalty\'de her üyenin bakiyesinin bir bölümünü geceden mağazalara ayırabilirsiniz. Kasa internetsiz kaldığında üye bu bölümü harcayabiliyor. Ayrılan süre bitene kadar aynı puan online mağazada kullanılamıyor.'},
      ]},
      {h: 'İadeleri baştan konuşun', blocks: [
        {p: 'Müşteri internetten aldığı ürünü mağazaya geri getirecek. Puanın aynı sipariş üzerinden düzeltilebilmesi için kasanın ilk siparişin numarasını bilmesi gerekir. Hesabın nasıl yapıldığını iade rehberimizde anlattık.'},
      ]},
      {h: 'Herkese açmadan önce deneyin', blocks: [
        {ul: [
          'Mağazadan alışveriş yapın, bakiyeye internetten bakın.',
          'İnternette puan harcayın, kasada bakiye sorun.',
          'Aynı satışı iki kez gönderin. Bir kez kaydedilmeli.',
          'Kasanın bağlantısını kesip iki satış yapın, sonra yeniden bağlayın.',
          'Online siparişin bir ürününü mağazadan iade edin.',
          'Üye olmayan bir müşteriye satış yapın.',
        ]},
        {p: 'Birkaç hafta bir iki mağazada kullanın. Sizin aklınıza gelmeyen durumları mağaza çalışanlarınızdan duyacaksınız.'},
      ]},
      {h: 'Ino Loyalty\'de nasıl?', blocks: [
        {p: 'Ino Loyalty\'de her üyenin tek bir hesabı var. Online mağazanız, mobil uygulamanız ve kasalarınız aynı bakiyeyle çalışıyor. Bir sipariş yanlışlıkla iki kez gönderildiğinde sipariş numarası aynı olduğu için puan ikinci kez verilmiyor.'},
        {p: 'Online mağazanızı bir tanım dosyasıyla bağlayabilirsiniz. Kasa için iki seçeneğiniz var: satış sırasında Ino API\'sini çağırmak ya da satış dosyasını günde bir kez göndermek. Dosyayla başlayıp sonradan API\'ye geçerseniz puan kurallarınız ve üye hesaplarınız aynı kalır.'},
      ]},
    ],
    faq: [
      ['Kasaları değiştirmemiz gerekir mi?', 'Çoğu zaman gerekmiyor. API çağırabilen ya da satışlarını dosya olarak verebilen bir kasayı bağlayabilirsiniz.'],
      ['Eski programdaki puanlar ne olacak?', 'Açılış bakiyesi olarak yükleyin ve bir geçerlilik süresi verin. Geçişten önce üyelere eski puanlarının yeni programda kaç TL edeceğini bildirin.'],
      ['Müşteri mağazada üye olabilir mi?', 'Evet. Kasiyer telefon numarasını girebilir ya da müşteri QR kodu okutup formu kendisi doldurabilir. Kasada sıra varken ikincisi daha hızlı.'],
    ],
  },

  'apple-wallet-loyalty-card': {
    date: '2026-12-29',
    title: 'Apple Wallet sadakat kartı nasıl yapılır? · Ino Loyalty',
    description: 'Apple Wallet sadakat kartında neler olmalı, üye kartı nasıl ekliyor, kasada nasıl okunuyor, puan nasıl güncelleniyor? Ino Loyalty\'den örnek kartlarla.',
    h1: 'Apple Wallet\'ta sadakat kartı nasıl yapılır?',
    answer: 'Wallet kartı, iPhone\'un Cüzdan uygulamasında açılan imzalı bir dosya. Üyenin puanı, kademesi ve kasada okutacağı kod bu kartta duruyor, her alışverişten sonra da yenilenebiliyor. Dosyanın hazırlanmasını, imzalanmasını ve güncellenmesini kendi yazılım ekibinize yaptırabilir ya da bunları hazır sunan bir sadakat platformu kullanabilirsiniz. Tryino\'nun sadakat platformu Ino Loyalty\'de kartı bir ayar sayfasında tasarlıyorsunuz, üye de bir düğmeyle telefonuna ekliyor.',
    sections: [
      {h: 'Kartta neler olmalı?', blocks: [
        {p: 'Üye kartı iki şey için açar: kasada kodu göstermek ve kaç puanı olduğuna bakmak. Bu ikisi ilk bakışta bulunsun, kalan alanı da onlara yardımcı olacak bilgilere ayırın.'},
        {phones: ['try-retail', 'back'], alt: 'Bir sadakat kartının iPhone Cüzdan uygulamasındaki ön yüzü: puan, kademe, üyelik tarihi, yakında silinecek puan ve karekod. Yanında arka yüzü: üye kodu, davet kodu, son ödül ve iletişim bilgileri'},
        {ul: [
          'Ön yüzde puan, kademe, kod ve üyenin adı. Yakında silinecek puana da yer ayırmanızı öneririz, üyeye geri gelmek için bir sebep veriyor.',
          'Kartın altında siparişe ya da tekliflerinize götüren bir düğme.',
          'Arka yüzde telefon, e-posta, mağaza bulma bağlantısı, çalışma saatleri ve program koşulları.',
        ]},
        {p: 'Kod, görselin ortasına geliyor. Ortası kapandığında da güzel duran bir arka plan seçin ve yazıların görselin üstünde okunduğunu kontrol edin. Buradaki kartlar kurgusal markalara ait.'},
      ]},
      {h: 'Yeni ve eski iPhone\'lar', blocks: [
        {p: 'iOS 27 ile birlikte kartın tamamına arka plan görseli, altına da düğme koymak mümkün. Daha eski sürümlerde aynı kart ince bir şerit görselle ya da düz renkle, düğmeler olmadan açılıyor. Üyelerinizde iki tür telefon da olacağı için iki görünümü de hazırlayın.'},
      ]},
      {h: 'Üye kartı nereden ekliyor?', blocks: [
        {ul: [
          'Online mağazada, ödül panelindeki "Apple Wallet\'a ekle" düğmesinden.',
          'Mağazada, kasada üye olan müşteriye SMS ile giden bağlantıdan.',
        ]},
        {p: 'Kartı önermek için en iyi an, müşterinin puan kazandığı an. "120 puanınız oldu" cümlesini yeni duymuş birinin kartı saklamak için sebebi var.'},
      ]},
      {h: 'Kasada okutma', blocks: [
        {p: 'Önce barkod okuyucularınıza bakın. Telefon ekranından karekod okuyabilen modellerde sorun çıkmaz. Eski lazer okuyucuların çoğu yalnız çizgi barkod tanıyor, bazıları ekrandan hiç okuyamıyor. Kod türüne karar vermeden önce kendi okuyucunuzu bir telefonla deneyin.'},
        {p: 'Telefon numarasıyla üye bulma seçeneği de kalsın. Şarjı biten ya da Android kullanan üyeler için gerekecek.'},
      ]},
      {h: 'Kartın güncel kalması', blocks: [
        {p: 'Alışverişten sonra platform Apple\'a kartın değiştiğini haber veriyor, iPhone da yeni halini indiriyor. Üyenin bir şey yapması gerekmiyor. İsterseniz değişiklik telefonda bildirim olarak da görünebilir, örneğin "Puanınız 2.480 oldu". Hangi değişikliklerde bildirim gideceğini baştan düşünün. Her kahveden sonra gelen bildirimi üyeler kısa sürede kapatıyor.'},
      ]},
      {h: 'Kendi ekibinizle yapmak isterseniz', blocks: [
        {p: 'Kart biçimi Apple\'ın belgelerinde anlatılıyor ve her geliştiriciye açık. Yapılacak işler şunlar:'},
        {ol: [
          'Apple geliştirici hesabı ve kartları imzalamak için bir sertifika. Sertifikanın süresi dolmadan yenilenmesi gerekiyor.',
          'Her üye için kartı oluşturup imzalayan yazılım.',
          'iPhone\'ların kaydolduğu ve kartın yeni halini indirdiği bir web servisi.',
          'Bakiye değiştiğinde kartın da değişmesi için puan sisteminizle bağlantı.',
          'Pazarlama ekibinin yazılımcıya sormadan görünümü değiştirebileceği bir sayfa.',
        ]},
      ]},
      {h: 'Ino Loyalty\'de hazırlamak', blocks: [
        {ol: [
          'Ino Console\'da Ayarlar\'dan Apple Wallet sayfasını açın ve kartı etkinleştirin.',
          'Logonuzu ve arka plan görselinizi yükleyin, renkleri seçin. Önizlemede iOS 27 görünümüne, eski iPhone\'lardaki görünüme ve arka yüze bakabilirsiniz.',
          'İsterseniz belirli tarihler ya da kademeler için ayrı görseller ekleyin.',
          'Ön yüzde görünecek bilgileri açıp kapatın, isterseniz iki düğme ekleyin.',
          'Kasanızın okuyabildiği kod türünü seçin: karekod, PDF417, Aztec ya da çizgi barkod.',
          'Kaydedin. Üyelerin telefonundaki kartlar da yeni tasarıma geçiyor.',
        ]},
        {shot: 'wallet-switches', alt: 'Ino Console\'da Apple Wallet ayarları: ön yüzdeki bilgilerin anahtarları, kartın altındaki iki düğme, kod türü ve canlı önizleme'},
      ]},
    ],
    faq: [
      ['Üyenin uygulamamızı indirmesi gerekiyor mu?', 'Hayır. Cüzdan uygulaması iPhone\'da hazır geliyor.'],
      ['Apple geliştirici hesabı açmamız gerekiyor mu?', 'Ino Loyalty\'yi Tryino barındırıyorsa gerekmiyor. Kartlar bizim sertifikamızla imzalanıyor, üzerinde sizin adınız, logonuz ve renkleriniz var.'],
      ['Android kullanan üyeler ne yapacak?', 'Wallet kartı iPhone için. Diğer üyeler kasada telefon numarasını söyleyebilir, puanlarına da online mağazanızdan bakabilir.'],
      ['Tasarımı sonradan değiştirebilir miyiz?', 'Evet. Telefonlardaki kartlar yeni tasarıma geçtiği için kimsenin kartı yeniden eklemesi gerekmiyor.'],
      ['Yılbaşında ya da indirim döneminde karta özel görsel koyabilir miyiz?', 'Evet. Görseli yükleyip başlangıç ve bitiş tarihini giriyorsunuz. Dönem bitince kart önceki görseline dönüyor. Kademeler için de ayrı görsel seçebilirsiniz, örneğin Gold üyelerin kartı farklı görünebilir.'],
    ],
  },

  'points-on-returns': {
    title: 'İade edilen üründe puan ne olur? Örnekli hesap',
    description: 'Kısmi ve tam iadede puan nasıl geri alınır, harcanmışsa ne yapılır, kampanya puanı nasıl düzeltilir? Örnek hesap ve Ino Loyalty\'deki üç iade politikası.',
    h1: 'İade edilen üründe puan ne olmalı?',
    answer: 'Müşteride kalan ürünlerin puanını yeniden hesaplayın, fazla verileni geri alın. İade, kampanyanın koşulunu bozuyorsa kampanya puanının kalıp kalmayacağına önceden karar verin. Müşteri iade ettiği ürünü puanla ödediyse o puanları hesabına geri verin. Tryino\'nun sadakat platformu Ino Loyalty\'de iade politikasını bir kez seçmeniz yeterli, puanlar her iadede ona göre düzeltiliyor.',
    sections: [
      {h: 'Üç ürünlük bir örnek', blocks: [
        {p: 'Üye 1.000 TL, 600 TL ve 400 TL\'lik üç ürün alıyor. Programda her 10 TL için 1 puan var. Ayrıca 1.500 TL üzeri sepetlere iki kat puan veriliyor. Üye 200 puan programdan, 200 puan kampanyadan olmak üzere 400 puan kazanıyor. Sonra 600 TL\'lik ürünü iade ediyor.'},
        {p: 'Sepette 1.400 TL kaldı, yani kampanya sınırının altına indi. Kampanya puanı için üç yol var:'},
        {table: {head: ['Kararınız', 'Kalan puan', 'Geri alınan puan'], rows: [
          ['Kampanyayı yeniden hesaplamak', '140', '260'],
          ['Kampanya puanına dokunmamak', '340', '60'],
          ['Kampanya puanından iade edilen ürünün payını almak', '280', '120'],
        ]}},
        {p: 'Sınırı geçmek için ürün ekleyip sonra iade edenlerden çekiniyorsanız ilk yöntem daha güvenli. İkincisi daha pahalı ama müşteriye anlatması kolay. Hangisini seçerseniz program koşullarına yazın.'},
      ]},
      {h: 'Puan çoktan harcandıysa', blocks: [
        {p: 'Üye 400 puanın hepsini ertesi gün kullanmış, siz 260 puan geri alacaksınız. Bakiyenin eksiye düşmesine izin verip yeni alışverişlerle kapanana kadar harcamayı durdurabilirsiniz. Bir başka seçenek de bakiyeyi sıfırda bırakıp farkı üstlenmek.'},
        {p: 'Bu durumu baştan önlemek de mümkün. Kazanılan puanı iade süresi bitene kadar beklemede tutabilirsiniz. İade süreniz 14 günse üye puanını hemen görüyor ama ancak 14 gün sonra harcayabiliyor. İadenin çok olduğu giyimde işe yarayan bir yöntem. Markette müşteriyi gereksiz yere bekletmiş olursunuz.'},
      ]},
      {h: 'Müşteri puanla ödediyse', blocks: [
        {p: 'Puanla ödenen kısmı puan olarak, kalanını para olarak iade edin. Puanın geçerlilik tarihine de bakın. İade sürerken tarihi geçtiyse üyeye 30 gün gibi bir ek süre vermek gerekir.'},
        {p: 'Kuponda da benzer bir karar var. Siparişi siz iptal ettiyseniz ya da ürün kusurluysa kuponu geri verin. Müşteri yalnızca vazgeçtiyse birçok program kuponu yeniden vermez.'},
      ]},
      {h: 'Ino Loyalty\'de nasıl?', blocks: [
        {p: 'Program ayarlarında üç hazır iade politikası var: müşteri dostu, dengeli ve sıkı. Birini seçip ayrıntılarını değiştirebilirsiniz. Varsayılan politika dengeli olan. Bunda kampanya yeniden hesaplanıyor, bakiye eksiye düşebiliyor, iadeyle dönen ve tarihi geçmiş puan için 30 gün ek süre var. İsterseniz bir kampanyaya ayrı bir iade kuralı da verebilirsiniz.'},
        {p: 'İadeyi tamamlamadan önce sonucu mağazanızdan ya da kasanızdan sorgulayabilirsiniz. Böylece çalışanınız geri ödenecek tutarı ve puanı müşteriye onaydan önce söyleyebilir.'},
      ]},
    ],
    faq: [
      ['İade üyenin kademesini etkiler mi?', 'Kademe harcamaya ya da puana bağlıysa iade edilen tutar hesaptan düşmeli. Tek bir iade yüzünden üyeyi hemen alt kademeye indirmek ise kırıcı olur. Birçok program bunun için bir sonraki değerlendirme tarihini bekler.'],
      ['Fişsiz iadede ne yapılır?', 'Üyenin telefon numarasıyla geçmiş siparişlerine bakın. Sipariş bulunamazsa düzeltilecek puan da yoktur, mağazanızın fişsiz iade kuralı geçerli olur.'],
      ['Müşteriye iadeyi nasıl göstermeli?', 'Parayı ve puanı ayrı satırlarda yazın. Örneğin "kartınıza 450 TL, hesabınıza 500 puan iade edildi".'],
    ],
  },

  'choosing-loyalty-platform': {
    title: 'Sadakat platformu seçerken sorulacak 12 soru',
    description: 'Sadakat platformu demosunda sorulacaklar: kampanya, iade, kasa bağlantısı, onay, üye verisi, fiyat ve ayrılma koşulları. Ino Loyalty\'nin cevaplarıyla birlikte.',
    h1: 'Sadakat platformu seçerken neler sorulmalı?',
    answer: 'Gerçekten yaptığınız üç kampanyayı ve zor bir iade örneğini yazın, her firmadan bunları ekranda göstermesini isteyin. Ardından mağazanızın ve kasanızın nasıl bağlanacağını, üye verisinin nerede duracağını, fiyatın neye göre arttığını ve ayrılırsanız verinizi nasıl alacağınızı sorun. Kendi platformumuz Ino Loyalty\'nin bu soruların bir kısmına verdiği cevapları yazının sonunda bulabilirsiniz.',
    sections: [
      {h: 'Demodan önce', blocks: [
        {p: 'Biz de bir sadakat platformu geliştiriyoruz, bu yazıyı onu bilerek okuyun. Sorular biz dahil her firmaya sorulabilir.'},
        {p: 'Önce programdan ne beklediğinizi yazın. "Bir kez alan müşteri 90 gün içinde tekrar gelsin" diyorsanız başka, "mağazadan kimin alışveriş yaptığını bilelim" diyorsanız başka bir program kurarsınız. Beklediğiniz üye sayısını, aylık sipariş sayınızı ve kullandığınız sistemleri de listeye ekleyin.'},
      ]},
      {h: 'Kurallar ve kampanyalar', blocks: [
        {ol: [
          'Bu üç kampanyayı şimdi, biz izlerken kurabilir misiniz? Cevap "danışmanımız yapar" ise her seferinde ne kadar ödeyeceğinizi sorun.',
          'Aynı sepete iki kampanya uyarsa ne olur? İkisinin toplanacağına ya da iyi olanın geçerli olacağına siz karar verebilmelisiniz.',
          'Kampanyayı müşteriler görmeden nasıl deneriz?',
          'Kampanyayı kim yayına alabilir, ikinci bir kişinin onayını zorunlu tutabilir miyiz?',
        ]},
      ]},
      {h: 'İade, mağaza ve bağlantılar', blocks: [
        {ol: [
          'Müşteri puanlarını harcadıktan sonra üç üründen birini iade ederse sistem ne yapıyor?',
          'Kasanın interneti kesilince satış devam ediyor mu, o satışların puanı ne oluyor?',
          'E-ticaret altyapımız nasıl bağlanıyor? Belgesini isteyin. Altyapı değiştiğinde bağlantıyı kimin düzelteceğini de sorun.',
          'Gelecek yıl e-posta aracımızı değiştirirsek ne yapmamız gerekir?',
        ]},
      ]},
      {h: 'Veri, fiyat ve ayrılma', blocks: [
        {ol: [
          'Üye verisi nerede duruyor? Şirketimiz isterse kendi bulut hesabımızda kalabilir mi?',
          'Üye verisini görmek ya da sildirmek isterse nasıl bir yol izleniyor?',
          'Fiyat neye göre artıyor? Üye, sipariş, mağaza, modül ya da mesaj sayısı olabilir. Bugünkünün iki katı büyüklükte ne ödeyeceğinizi sorun.',
          'Ayrılırsak hangi veriyi, hangi biçimde alırız? Üyeler, geçerlilik tarihleriyle puan bakiyeleri ve izin kayıtları listede olmalı.',
        ]},
      ]},
      {h: 'Demolardan sonra', blocks: [
        {p: 'Test ortamı isteyin ve programı kullanacak kişiler kendi başlarına bir kampanya kurmayı denesin. Yarım saatlik bu deneme ikinci bir sunumdan daha çok şey gösterir. Firmanın size yakın büyüklükte bir müşterisi varsa onunla konuşun. Yeni bir firmanın böyle bir müşterisi olmayabilir, o zaman sözleşmeye deneme süresi koydurun.'},
        {p: 'Tek bir online mağazanız ve tek bir puan kuralınız varsa büyük bir platforma ihtiyacınız olmayabilir. E-ticaret altyapınızın uygulama mağazasındaki bir uygulama yeterli olabilir. Üye ve puan kayıtlarınızı düzenli tutarsanız ileride taşınmak da kolay olur.'},
      ]},
      {h: 'Ino Loyalty\'nin bu soruların bir kısmına cevabı', blocks: [
        {ul: [
          'Kampanya: Ekibiniz beş adımda kendisi hazırlayabilir ya da fikrini bir cümleyle yazıp taslağı Ino AI\'dan isteyebilir.',
          'Deneme: Kampanyayı müşteriler görmeden önce örnek bir sepette deneyebilirsiniz.',
          'Onay: Kampanyayı yayına almak için onay yetkisi olan birinin onayı gerekiyor.',
          'İade: Üç politikadan birini seçip ayrıntılarını değiştirebilirsiniz. Puan, müşteride kalan ürünlere göre yeniden hesaplanıyor.',
          'Bağlantılar: E-ticaret altyapınızı, kasanızı ve pazarlama araçlarınızı kendinizin de düzenleyebileceği bir tanım dosyasıyla bağlıyorsunuz.',
          'Üye verisi: Tryino\'nun bulutunu ya da kendi Azure hesabınızı seçebilirsiniz.',
          'Veri talepleri: Silme ve bilgi talepleri, kalan yasal süreyle birlikte tek ekranda.',
        ]},
      ]},
    ],
    faq: [
      ['Kendimiz yazsak olmaz mı?', 'Puan kazandırmayı yazmak kısa sürüyor. Asıl zaman iadelere, süresi dolan puanlara, çakışan kampanyalara, internetsiz kasalara ve veri taleplerine gidiyor. Sonrasında birinin bakımını da yapması gerekecek. Bu işe ayıracak bir ekibiniz varsa düşünülebilir.'],
      ['Programa başlamak ne kadar sürer?', 'En çok bağlantılara ve kurallarda ne kadar çabuk anlaştığınıza bağlı. Firmadan sizin yapmanız gereken işlerin listesini isteyin, gecikme genellikle orada olur.'],
      ['Ino Loyalty bu sorulara ne cevap veriyor?', 'Listeyi demoya getirin, soruları ekranda tek tek cevaplayalım. Yapamadığımız bir şey varsa onu da söyleyeceğiz.'],
    ],
  },

  'ai-loyalty-campaign': {
    title: 'Yapay zekâ ile sadakat kampanyası nasıl hazırlanır?',
    description: 'Ino Loyalty\'de adım adım örnek: alışverişi bırakan üyeleri bulma, bir cümleden kampanya taslağı çıkarma, sepette deneme, onay ve kontrol grubuyla ölçme.',
    h1: 'Yapay zekâ ile sadakat kampanyası hazırlamak',
    answer: 'Müşteri grubu bulmak, fikrinizi kampanya taslağına çevirmek ve sonucu özetlemek için yapay zekâdan yararlanabilirsiniz. Üye sayısı ve maliyet sadakat sisteminizden gelmeli, kampanyayı da bir kişi onaylamalı. Aşağıda bu adımları Ino Loyalty ekranlarında görebilirsiniz.',
    sections: [
      {h: '1. Müşteri grubunu bulun', blocks: [
        {p: 'Ino Console\'da Segmentler ekranını açıp "Ino AI ile keşfet" düğmesine basın. Üyelerinizin alışverişlerinden çıkan birkaç grup ve her biri için bir kampanya önerisi göreceksiniz.'},
        {shot: 'discover', alt: 'Ino AI\'ın önerdiği müşteri grupları. 90 gündür alışveriş yapmayan yaklaşık 860 düzenli müşteri de listede'},
        {p: 'Demo firmamızda çıkan gruplardan biri "Uzaklaşan sadık üyeler". Son bir yılda en az üç alışveriş yapmış, 90 gündür gelmeyen yaklaşık 860 kişi. Kural kartın üzerinde yazıyor, istediğiniz grubun bu olup olmadığına bakın. Uygunsa segment olarak kaydedin.'},
      ]},
      {h: '2. Ne sunacağınızı yazın', blocks: [
        {p: 'Yeni bir kampanya açıp bir cümleyle anlatın. Örneğin "Hafta sonu Gold üyelere dış giyimde iki kat puan".'},
        {shot: 'campaign-ai', alt: 'Ino AI\'ın bir cümleden çıkardığı kampanya taslağı. Kategori, günler, tarihler ve kademe doldurulmuş'},
        {p: 'Taslakta kategori, günler, hedef kitle ve ödül doldurulmuş olarak geliyor. Yanında, cümlenizde yazmayan ama Ino AI\'ın kendi seçtiği şeylerin bir listesi var. Görseldeki örnekte bitiş tarihi verilmediği için kampanyayı 30 günlük kurmuş. Bu listeyi mutlaka okuyun, söylemediğiniz bir tarih kolayca gözden kaçar.'},
        {p: 'Cümleye ne kadar bilgi koyarsanız tahmine o kadar az iş kalır. Grubu, ürünleri, ödülü, tarihleri ve bütçeyi yazın.'},
      ]},
      {h: '3. Örnek sepette deneyin', blocks: [
        {p: 'Test sepetine birkaç ürün koyup üyenin ne kazanacağına bakın. Bir sepet sınırın biraz altında, biri biraz üstünde olsun. Bir tanesine de kampanyaya girmemesi gereken bir ürün ekleyin.'},
        {shot: 'test', alt: 'Ino Console\'da kampanyanın test adımı, örnek sepet ve sonucu'},
      ]},
      {h: '4. Onaya gönderin', blocks: [
        {p: 'Kampanya onaya giderken son 200 sepetle deneniyor. Onaylayacak kişi aylık beklenen maliyeti, kampanyanın kaç sepette geçerli olduğunu ve hangi kampanyalarla çakıştığını kısa bir özetten okuyabilir.'},
        {shot: 'approval', alt: 'Onaylayıcı özeti, beklenen maliyet, bütçe uyarısı ve çakışan kampanyalar'},
        {p: 'Özetin altındaki uyarılar sistemin kendi hesabı. Üstteki metin Ino AI\'ın, yani yanlış olabilir. Onaylayan kişi ikisini de okumalı.'},
      ]},
      {h: '5. Sonuca bakın', blocks: [
        {p: 'Kampanyayı kurarken bir kontrol grubu ayırın. Bu üyeler tekliften yararlanmaz. Teklif alanların %12\'si, kontrol grubunun %9\'u geri geldiyse kampanyanın getirdiği yaklaşık %3\'tür. Kontrol grubu olmasaydı %12\'nin hepsini kampanyaya yazacaktınız.'},
        {p: 'Kampanya sürerken Ino AI\'dan inceleme isteyebilirsiniz. Demo örneğinde bütçenin yaklaşık dokuz günde biteceğini yazıyor ve sınırı yükseltmeyi öneriyor. Bu öneri de onaylayacak kişiye gidiyor.'},
      ]},
    ],
    faq: [
      ['Ino AI kampanyayı kendisi başlatabilir mi?', 'Hayır. Ino AI\'dan yalnız taslak isteyebilirsiniz. Kampanyayı başlatmak için onay yetkisi olan bir kişi gerekiyor.'],
      ['Taslakta en çok ne yanlış çıkar?', 'Tarih aralığı, fazla geniş seçilmiş kategori ve unutulan üye başına sınır. Örnek sepet ve seçimler listesi bunları yakalamak için var.'],
      ['Kontrol grubu ne kadar büyük olmalı?', 'Yüzde on ile başlanabilir. Birkaç yüz üyelik bir kampanyada sonuç tesadüfen de oynar, bu yüzden yalnız büyük farkları dikkate alın.'],
    ],
  },

  'connect-online-shop': {
    title: 'E-ticaret sitesini sadakat programına bağlama, adım adım',
    description: 'Online mağazayı tek bir tanım dosyasıyla Ino Loyalty\'ye bağlama örneği: dosyayı oluşturma, yapay zekâ asistanına doldurtma, kontrol ve ilk test siparişleri.',
    h1: 'E-ticaret sitesi sadakat programına nasıl bağlanır?',
    answer: 'Mağazanızın ödenen siparişleri ve iadeleri sadakat sistemine bildirmesi gerekir. Ino Loyalty\'de bu bildirimleri tek bir tanım dosyasında anlatıyorsunuz. Hazır bir iskeletle başlayıp mağazanızın alan adlarını yazmanız, sonra dosyayı bir komutla kontrol edip test ortamına kurmanız yeterli.',
    sections: [
      {h: 'Neler gerekiyor?', blocks: [
        {ul: [
          'API\'si olan ve sipariş ödendiğinde ya da iade edildiğinde bildirim (webhook) gönderebilen bir e-ticaret altyapısı',
          'Bu altyapının API belgesi ve deneme mağazası için bir API anahtarı',
          'Ino Loyalty test ortamı ve o ortamın API anahtarı',
          'Terminal kullanabilen biri',
        ]},
        {p: 'Önce Ino Hub\'a bakın. Altyapınız için onaylı bir tanım varsa Ino Console\'dan kurabilirsiniz, bu rehberin çoğuna ihtiyacınız kalmıyor.'},
      ]},
      {h: '1. Dosyayı oluşturun', blocks: [
        {code: 'brew install tryinoteam/tap/ino\nino connector definition new ./magazam --id local_magazam --kind ecommerce'},
        {p: 'İkinci komuttan sonra yeni bir klasörünüz olacak. İçinde connector.json ve alanları açıklayan RULES.md var. İskelet Ino\'nun kontrolünden geçmiş durumda, yani çalışan bir dosyayı değiştirerek ilerliyorsunuz.'},
      ]},
      {h: '2. Mağazanızın alanlarını yazın', blocks: [
        {p: 'Mağazadan gelen her bildirimin karşısına Ino\'da yapılacak işlemi yazın. Aşağıdaki örnekte ödenen sipariş satışa dönüşüyor, sipariş numarası da order.code alanından okunuyor.'},
        {code: '"routes": [{\n  "topics": ["orders/paid"],\n  "operation": "transaction.create",\n  "payload": {\n    "order_number": { "from": "order.code" }\n  }\n}]'},
        {p: 'Dosyayı kendiniz doldurabilir ya da bir yapay zekâ asistanına verebilirsiniz. Klasörü kullandığınız asistanda açın, altyapının API belgesini ekleyin ve RULES.md\'ye uyarak connector.json dosyasını tamamlamasını isteyin. Öncesinde ino agent setup komutunu çalıştırırsanız asistan için hazırladığımız talimatlar da kurulur.'},
        {p: 'API anahtarını dosyaya yazmayın. Onu kurulum sırasında gireceksiniz.'},
      ]},
      {h: '3. Kontrol edin', blocks: [
        {code: 'ino connector package check ./magazam/connector.json'},
        {p: 'Hataların hepsini, dosyadaki yerleriyle birlikte tek listede göreceksiniz. Listeyi asistana geri verin, kontrol geçene kadar tekrarlayın.'},
      ]},
      {h: '4. Test ortamına kurun', blocks: [
        {code: 'ino connector package save ./magazam/connector.json\nino connector package preview local_magazam 1.0.0 \\\n  --set baseUrl=https://test.magazam.com --set channel=WEB'},
        {p: 'Önizlemede dosyanın hangi adrese bağlanacağı, hangi işlemleri yazacağı ve mağazaya hangi olayları göndereceği yazıyor. Listeyi okuduktan sonra önizlemenin verdiği kodla ino connector package install komutunu çalıştırın. Liste değişirse eski kod geçersiz olur, yeniden bakmanız gerekir.'},
      ]},
      {h: '5. Birkaç sipariş deneyin', blocks: [
        {ul: [
          'Bir üyenin normal siparişi. Puan doğru mu?',
          'İndirimli bir sipariş. Puan ödenen tutar üzerinden mi verilmiş?',
          'Aynı bildirimi iki kez gönderin. Sipariş bir kez görünmeli.',
          'Üye olmayan birinin siparişi',
          'Önce tek ürün, sonra kalanların iadesi',
        ]},
        {p: 'Hepsi doğruysa aynı kurulumu canlı ortamda, canlı mağazanın adresi ve anahtarıyla yapın.'},
      ]},
      {h: 'Tanım dosyası yetmezse', blocks: [
        {p: 'Bazı altyapılara yalnız kendi yazılım kütüphaneleriyle ulaşılıyor, bazılarında HTTP dışında bir protokol var. Bu durumda sunucunuzda çalışan ve Ino API\'sini çağıran küçük bir bağlayıcı yazmanız gerekiyor. Komut satırı aracıyla Node.js, Python ya da C# için bir başlangıç projesi oluşturabilirsiniz.'},
      ]},
    ],
    faq: [
      ['Kendi dosyamızı Ino Console\'dan kurabilir miyiz?', 'Bugün kendi yazdığınız dosyaları komut satırından kurabiliyorsunuz. Ino Console\'dan Ino Hub\'daki onaylı tanımları kurabilirsiniz.'],
      ['E-ticaret altyapısı API\'sini değiştirirse ne yaparız?', 'Dosyayı düzeltip sürüm numarasını yükseltin, yeni sürümü önce test ortamına kurun. Puan kurallarınızda ve üye kayıtlarınızda bir değişiklik olmuyor.'],
      ['Dosya puan kurallarımızı değiştirebilir mi?', 'Hayır. Dosyanın işi sepeti ve siparişi iletmek. Puan ve indirim, programınızdaki kurallara göre Ino\'da hesaplanıyor.'],
    ],
  },

  'loyalty-from-claude': {
    title: 'Sadakat programını Claude ile yönetmek (MCP) · Ino Loyalty',
    description: 'Claude\'u MCP ile Ino Loyalty\'ye bağlayın, kampanya sonuçlarını Türkçe sorun, kampanya taslağı hazırlatın. Kurulum komutları ve örnek sorularla.',
    h1: 'Sadakat programını Claude ile yönetmek',
    answer: 'Ino Loyalty\'nin bir MCP sunucusu var. MCP, Claude gibi asistanların başka yazılımlara bağlanma yöntemi. Bağlandıktan sonra Claude\'a kampanya sonuçlarını sorabilir, program kurallarınıza baktırabilir, kampanya ve segment taslağı hazırlatabilirsiniz. Kampanyanın başlaması için yine Ino Console\'da onay gerekiyor.',
    sections: [
      {h: 'Kurulum', blocks: [
        {p: 'Ino komut satırı aracı ve yetkisi olan bir Ino Loyalty kullanıcısı yeterli. İlk denemeyi test ortamında yapın.'},
        {code: 'brew install tryinoteam/tap/ino\nino login --base-url https://api.inoloyalty.com/t/firma-kodunuz\nino agent setup --client claude-desktop --remote'},
        {p: 'İkinci komuttan sonra açılan tarayıcı sayfasında iş hesabınızla giriş yapın. Claude\'un ulaşabildiği bilgiler sizin rolünüzle sınırlı. Son komutla Ino, Claude\'un ayarlarına ekleniyor, eski ayarlarınızın yedeği de duruyor. Sohbete API anahtarı yapıştırmanız gerekmiyor.'},
      ]},
      {h: 'Neler sorabilirsiniz?', blocks: [
        {ul: [
          '"Geçen ay biten kampanyalar nasıl gitti? Tablo yap."',
          '"Bu yıl en çok büyüyen kademe hangisi?"',
          '"Bizde puan kazanma ve harcama kuralları neler?"',
          '"İki kez kahve almış ama son 45 gündür almamış üyelerden segment oluştur."',
          '"Bu üyelere sonraki alışverişlerinde 100 puan veren, üç hafta sürecek bir kampanya taslağı hazırla."',
        ]},
        {p: 'Teknik ekip de kullanabilir. Bir isteğin neden hata verdiğini ya da kupon kullanıldığında hangi olayın gönderildiğini Claude\'a sorabilirler. Yanıtlar Ino belgelerine ve kayıtlarına dayanıyor.'},
      ]},
      {h: 'Bir örnek', blocks: [
        {p: 'Pazartesi toplantısına hazırlandığınızı düşünün. Geçen ayın kampanyalarını istiyorsunuz ve birinin en çok iki mağazada kullanıldığını görüyorsunuz. O üyelerin hangi kademelerde olduğunu soruyorsunuz. Sonra aynı kampanyanın diğer mağazalar için, gelecek cuma başlayacak bir taslağını istiyorsunuz.'},
        {p: 'Taslak Ino Console\'da sizin adınızla açılıyor. Örnek bir sepette deneyip onay için arkadaşınıza gönderiyorsunuz. O onaylamadan müşterilere bir şey yansımıyor.'},
      ]},
      {h: 'Neleri yapamıyor?', blocks: [
        {ul: [
          'Kampanya onaylayamıyor.',
          'Canlı ortamda yalnız taslak yazabiliyor. Diğer değişiklikler için test ortamını kullanın.',
          'Üyelerin adını ve iletişim bilgilerini göremiyor, bu alanlar maskeli.',
          'Sadakat verinizin dışını bilmiyor. Bir mağaza tadilat için bir hafta kapalı kaldıysa satışın neden düştüğünü sizin söylemeniz gerekiyor.',
        ]},
        {p: 'Üye verisini bir asistanla kullanmadan önce şirketinizin yapay zekâ kurallarına ve asistanın sağlayıcısıyla olan sözleşmenize bakın.'},
      ]},
      {h: 'MCP sunucusu olan bir sadakat platformunda nelere bakmalı?', blocks: [
        {p: 'Platformları karşılaştırıyorsanız bu soruları hepsine sorun, bize de.'},
        {ul: [
          'MCP sunucusu ürünün parçası mı, yoksa başkasının yayımladığı ayrı bir proje mi?',
          'Asistan kişinin kendi hesabıyla mı giriyor, her şeyi açan tek bir anahtarla mı?',
          'Canlı ortamda bir şey değiştirebiliyor mu, bunu kim onaylıyor?',
          'Üyelerin adı ve iletişim bilgileri asistandan gizleniyor mu?',
          'Asistanın kimin adına ne yaptığı kaydediliyor mu?',
        ]},
      ]},
      {h: 'Claude mu, Ino AI mı?', blocks: [
        {p: 'Ino AI, Ino Console\'un içinde ve her pakette var. Zaten o ekranlarda çalışanlar için daha pratik. Sadakat verisini bir tabloyla ya da sunumla birlikte kullanacaksanız veya sohbet ederek çalışmayı seviyorsanız Claude\'u bağlayabilirsiniz.'},
      ]},
    ],
    faq: [
      ['Başka asistanlarla da kullanabilir miyiz?', 'Evet, MCP destekleyen asistanlarla kullanabilirsiniz. Kurulum komutu Claude Desktop, Claude Code, Cursor ve VS Code için hazır.'],
      ['Bu bağlantıyı kapatabilir miyiz?', 'Evet, her ortam için ayrı ayrı kapatabilirsiniz. Rolünü kaldırdığınız kişinin asistan üzerinden erişimi de bitiyor.'],
      ['Yazılımcı olmak gerekir mi?', 'Hayır. Kurulum üç komut, sonrasında yalnız sohbete yazıyorsunuz.'],
    ],
  },

  'loyalty-app-or-platform': {
    title: 'Sadakat uygulaması mı, platformu mu, kendi yazılımınız mı?',
    description: 'E-ticaret altyapısının modülünü, sadakat uygulamasını, Ino Loyalty gibi bir sadakat platformunu ve kendi yazılımınızı karşılaştırın. Hangisi kime yeter?',
    h1: 'Sadakat uygulaması mı, sadakat platformu mu, kendi yazılımınız mı?',
    answer: 'Tek bir online mağazanız ve basit bir puan kuralınız varsa e-ticaret altyapınızın modülüyle ya da bir uygulamayla başlayın. Müşteriniz hem mağazadan hem siteden alıyorsa, kampanyalarda onay adımı gerekiyorsa ya da kendi sistemlerinizi bağlayacaksanız sadakat platformuna bakın. Kendi yazılımınızı yazmak, ona yıllarca bakacak bir ekibiniz varsa düşünülebilir. Tryino\'nun geliştirdiği Ino Loyalty bir sadakat platformu, Shopify mağazaları için ayrı bir Ino Loyalty uygulaması da var.',
    sections: [
      {h: 'Dört seçenek', blocks: [
        {p: 'Biz bir sadakat platformu ve Shopify mağazaları için bir uygulama geliştiriyoruz, yani tablodaki iki satırda tarafız. Tablo ürün türlerini genel olarak anlatıyor. Bir ürün, bulunduğu satırda yazandan fazlasını ya da azını yapabilir, demoda kontrol edin.'},
        {table: {head: ['', 'Ne sunar?', 'Size kalan iş', 'Ne zaman yeter?'], rows: [
          ['E-ticaret altyapısının modülü', 'Temel puan ya da üye fiyatı, altyapının kendi ekranlarında', 'Açmak ve oranı girmek', 'Tek online mağaza, tek basit kural'],
          ['Uygulama mağazasından uygulama', 'Puan, kademe, arkadaşını getir ve hazır mağaza görünümleri', 'Kurmak ve kuralları seçmek', 'Tek e-ticaret altyapısı, varsa onun kasasıyla'],
          ['Sadakat platformu', 'Site, mağaza ve mobil uygulama için tek üye hesabı, kampanya kuralları, yetkiler ve API', 'Sistemleri bağlamak ve kurallarda anlaşmak', 'Birden fazla satış kanalı, marka ya da ülke'],
          ['Kendi yazılımınız', 'Ne yazarsanız o', 'Bakım dahil her şey', 'Sadakat sattığınız ürünün parçasıysa ve ekibiniz varsa'],
        ]}},
      ]},
      {h: 'Kararı belirleyen sorular', blocks: [
        {ul: [
          'Müşteri nereden alıyor? Mağazadaki kasa ile online mağaza ayrı sistemlerde çalışıyorsa yalnız birine yazılmış bir uygulama alışverişlerin tamamını göremez.',
          'Kampanyayı kim kuruyor? Küçük ekipte bunu bir kişi yapar. Büyük firmada biri hazırlar, başkası onaylar. Sistem buna izin vermeli.',
          'Kurallarınız ne kadar ayrıntılı? "Her 40 TL\'ye 1 puan" her yerde kurulur. "Şu on iki mağazada, iki markada, yalnız Altın üyelere çift puan, outlet indirimiyle birleşmesin" her yerde kurulmaz.',
          'Puanı hangi sistemler bilmeli? Kasa, ERP, mobil uygulama, çağrı merkezi ve e-posta aracını yazın. Liste uzadıkça belgeleri düzgün bir API daha önemli olur.',
          'Üye verisinin nerede duracağına dair bir şirket kuralınız var mı? Varsa bunu en başta sorun, bazı seçenekler baştan elenebilir.',
        ]},
      ]},
      {h: 'Kendi yazılımını yazanların unuttukları', blocks: [
        {p: 'İlk sürüm çabuk çıkıyor: bir bakiye tablosu ve siparişe puan ekleyen bir kural. Zorluk, bir kısmı puanla ödenmiş bir siparişin yarısı iade edildiğinde ya da aynı sepete iki kampanya uyduğunda başlıyor. Süresi dolan puanlar, öğleden sonrayı internetsiz geçiren bir mağaza ve muhasebenin yıl sonunda kullanılmayan puanların tutarını sorması da listede.'},
        {p: 'Bunların hepsinin çözümü var. Kendi yazılımınızı hazır bir ürünün fiyatıyla karşılaştırırken bu işleri de hesaba katın. Üçüncü yılda bakımını kimin yapacağını da yazın.'},
      ]},
      {h: 'Sonradan değiştirmek', blocks: [
        {p: 'Küçük başlamakta sorun yok, yeter ki kayıtlarınızı yanınızda götürebilin. Seçmeden önce üyeleri, geçerlilik tarihleriyle puan bakiyelerini ve izin kayıtlarını dışa aktarabildiğinize bakın. Puan kurallarınızı sistemin dışında bir yere de yazın.'},
        {p: 'Ekip her hafta elle puan düzeltiyorsa, mağaza ve site müşterilerinin hesapları ayrıysa ya da istediğiniz kampanya araç yapamadığı için aylardır bekliyorsa değiştirme zamanı gelmiştir.'},
      ]},
      {h: 'Ino Loyalty bunların neresinde?', blocks: [
        {p: 'Ino Loyalty bir sadakat platformu ve birden fazla kanalda satış yapan firmalara uygun. Yalnız Shopify\'da satıyorsanız Shopify için ayrı bir Ino Loyalty uygulamamız var, oradan başlamanız daha doğru olur. E-ticaret altyapınızın modülü işinizi görüyorsa bize henüz ihtiyacınız yok.'},
      ]},
    ],
    faq: [
      ['Uygulama platformdan daha mı ucuz?', 'Aylık ücreti genellikle daha düşüktür. Karşılaştırırken uygulamanın yapmadığı işlere ve mağaza ile site puanlarını eşitlemeye giden saatleri de ekleyin.'],
      ['Uygulamayla başlayıp platforma geçebilir miyiz?', 'Üyeleri, bakiyeleri, geçerlilik tarihlerini ve izinleri dışa aktarabiliyorsanız geçebilirsiniz. Aktarımı üye sayınız yüz bine çıkmadan deneyin.'],
      ['Sadakat platformu ile sadakat framework\'ü arasında ne fark var?', 'İki kelime çoğu zaman birbirinin yerine kullanılıyor. Biz Ino Loyalty\'ye platform diyoruz, çünkü ekipler programı onun üzerinde yürütüyor. Yazılımcıların üzerine geliştirme yaptığı bölüme, yani API\'ye, olaylara ve başka sistemleri bağlayan tanım dosyalarına framework diyoruz.'],
    ],
  },

  'loyalty-in-your-own-cloud': {
    title: 'Sadakat platformu kendi Azure hesabınızda mı çalışmalı?',
    description: 'Ortak bulut, size özel kurulum ve kendi bulut hesabınız: üye verisi nerede durur, güncellemeyi kim yapar, fatura kime gelir? Ino Loyalty\'de üç seçenek de var.',
    h1: 'Sadakat platformu kendi bulut hesabınızda mı çalışmalı?',
    answer: 'Çoğu firma için sağlayıcının bulutu daha kolay, çünkü sunucu, güncelleme ve yedek işiyle siz uğraşmıyorsunuz. Şirket kuralınız, bir sözleşme ya da bağlı olduğunuz kurum üye verisinin kendi hesabınızda durmasını istiyorsa kurulumu kendi bulut hesabınızda yaptırın. O zaman sunucu faturası size ait, BT\'de de bu hesaba bakacak birine ihtiyacınız var. Ino Loyalty\'yi kendi Azure hesabınıza kurdurabilirsiniz, bu seçeneğin adı Ino Private.',
    sections: [
      {h: 'Üç kurulum şekli', blocks: [
        {table: {head: ['', 'Ortak bulut', 'Size özel kurulum', 'Kendi bulut hesabınız'], rows: [
          ['Başka kim kullanır?', 'Sağlayıcının diğer müşterileri, veriler ayrı tutulur', 'Yalnız siz', 'Yalnız siz'],
          ['Hesap kimin?', 'Sağlayıcının', 'Sağlayıcının', 'Sizin'],
          ['Sunucuyu kim öder?', 'Genellikle fiyata dahil', 'Fiyata dahil ya da ayrı kalem', 'Siz, kendi bulut faturanızda'],
          ['Veritabanını kim açabilir?', 'Sağlayıcının işletim ekibi', 'Sağlayıcının işletim ekibi', 'Ekibiniz ve yetki verdiğiniz kişiler'],
          ['Ne zaman başlanır?', 'En kısa sürede', 'Kurulum hazır olunca', 'BT ve güvenlik ekibiniz onaylayınca'],
        ]}},
        {p: 'Ino Loyalty\'de üçü de var: Ino Cloud, Ino Dedicated ve Ino Private. Tablo genel bir karşılaştırma, başka sağlayıcılar işi farklı bölüşebilir.'},
      ]},
      {h: 'Kendi hesabınızı seçmek için iyi nedenler', blocks: [
        {ul: [
          'Şirket kuralı ya da bir sözleşme müşteri verisinin dışarı çıkmasını yasaklıyor.',
          'Güvenlik ekibiniz kendi anahtarlarını, ağ kurallarını ve kayıtlarını kullanmak istiyor.',
          'Sistemlerinizin çoğu zaten Azure\'da ve bunu yöneten kişiler var.',
          'Sadakat verisini dışarı kopyalamadan diğer verilerinizle birlikte sorgulamak istiyorsunuz.',
        ]},
        {p: '"Bizde durursa daha güvenli olur" tek başına yeterli bir neden sayılmaz. Kimsenin takip etmediği bir hesap, başında ekibi olan bir hizmetten daha güvenli olmaz.'},
      ]},
      {h: 'Sizden ne ister?', blocks: [
        {ul: [
          'Bir bulut aboneliği ve bütçesi. Fatura trafikle büyür, sağlayıcıdan kendi sipariş sayınıza göre bir tahmin isteyin.',
          'Uyarıları alan ve kimi arayacağını bilen biri',
          'Güncelleme kararı: kim başlatacak, ne zaman yapılacak, önce hangi ortamda denenecek?',
          'En az bir kez geri yüklenip denenmiş yedekler',
        ]},
      ]},
      {h: 'Sağlayıcıya sorun', blocks: [
        {ol: [
          'Hesabımızdan size hangi bilgiler geliyor? Listeyi yazılı isteyin.',
          'Ağımıza internetten bir giriş açmamız gerekiyor mu?',
          'Üründe yapay zekâ varsa dil modeli nerede çalışıyor?',
          'Yeni sürümü nasıl alıyoruz, kurmak için bir ay bekleyebilir miyiz?',
          'Sözleşme biterse sistem duruyor mu, verimizi okumaya devam edebilir miyiz?',
        ]},
      ]},
      {h: 'Ino Private\'ın ilk üç soruya cevabı', blocks: [
        {p: 'Ino Private\'ta kurulum sizin Azure hesabınızda. Üyeler, puanlar, siparişler, kampanyalar ve API anahtarları da orada duruyor. Tryino\'ya gelen bilgiler şunlar: lisans ve sürüm, sistemin çalışıp çalışmadığı, ortamların listesi, yönetici kullanıcıların adı, e-postası ve rolü.'},
        {p: 'Kurulumdan dışarı doğru tek bir güvenli bağlantı var, ağınıza giriş izni vermeniz gerekmiyor. Ino AI için de kendi Azure hesabınızdaki dil modelini kullanıyorsunuz.'},
      ]},
    ],
    faq: [
      ['Ortak bulut üye verisi için güvenli mi?', 'Olabilir. Her müşterinin veritabanının ayrı olup olmadığını, sağlayıcıda veritabanını kimlerin açabildiğini, erişimlerin nasıl kaydedildiğini ve son güvenlik testinin tarihini sorun. Ino Cloud\'da her firmanın veritabanı ayrı.'],
      ['KVKK kendi bulut hesabımızı zorunlu kılar mı?', 'KVKK kişisel verinin nasıl işleneceğine ve yurt dışına aktarılacağına dair koşullar koyar, bunlar her kurulum şeklinde geçerlidir. Sizin durumunuzda belirli bir konumun gerekip gerekmediğini hukukçunuza sorun.'],
      ['Kendi veri merkezimizde çalıştırabilir miyiz?', 'Ino Loyalty bugün Azure\'a kuruluyor. Başka bir ihtiyacınız varsa yazın, neyin mümkün olduğunu söyleyelim.'],
    ],
  },

  'connecting-loyalty-to-your-systems': {
    title: 'Sadakat entegrasyonu: hazır bağlantı, özel yazılım, tanım dosyası',
    description: 'Sadakat platformunu e-ticaret altyapısına, kasaya, ERP\'ye ve e-posta aracına bağlamanın üç yolu ve Ino Loyalty\'de tanım dosyasının nasıl çalıştığı.',
    h1: 'Sadakat platformunu sistemlerinize bağlamanın üç yolu',
    answer: 'Hazır bir bağlantı kurabilir, yazılımcıya özel entegrasyon yazdırabilir ya da bağlantıyı sadakat platformunun çalıştırdığı bir tanım dosyasında tarif edebilirsiniz. Kullandığınız alanları karşılıyorsa hazır bağlantıyla başlayın. Çok özel bir ihtiyacınız varsa yazılım yazdırabilirsiniz ama bakımını da üstlenmeniz gerekiyor. Tanım dosyasını değiştirmek daha kolay, bunun için karşı sistemin API\'si olmalı. Tryino\'nun sadakat platformu Ino Loyalty\'de bağlantıları tanım dosyasıyla kuruyorsunuz.',
    sections: [
      {h: 'Üç yolun karşılaştırması', blocks: [
        {table: {head: ['', 'Hazır bağlantı', 'Özel entegrasyon', 'Tanım dosyası'], rows: [
          ['Nedir?', 'Adı belli bir ürün için bitmiş bağlantı', 'Size özel yazılan program', 'Hangi alanın ve olayın ne anlama geldiğini yazan metin dosyası'],
          ['Kim hazırlar?', 'Sağlayıcı ya da bir partner', 'Yazılımcınız ya da ajansınız', 'Ekibiniz, bir partner ya da API belgesini okuyan yapay zekâ asistanı'],
          ['Nerede çalışır?', 'Genellikle sağlayıcıda', 'Sizin baktığınız bir sunucuda', 'Sadakat platformunun içinde'],
          ['Bir alan değişince?', 'Sağlayıcının güncellemesini beklemek', 'Yazılımcının kodu değiştirip yayına alması', 'Dosyayı düzenleyip yeni sürümü kurmak'],
          ['Nerede yetmez?', 'Hazırlayanın düşünmediği alan ve akışlarda', 'Yazan kişi ayrıldığında', 'API\'si olmayan ya da kendine özgü protokol kullanan sistemlerde'],
        ]}},
        {p: 'Ino Loyalty\'de tanım dosyasını tercih ettik, yazıyı bunu bilerek okuyun. Diğer iki yolu da kullanıyoruz: Ino Hub\'da olduğu gibi kurabileceğiniz onaylı tanımlar var, bazı sistemlere de küçük bir bağlayıcı yazmak gerekiyor.'},
      ]},
      {h: 'Uzun entegrasyon listesi neden yetmez?', blocks: [
        {p: 'Ürün sayfalarında genellikle onlarca logo görürsünüz. E-ticaret altyapınız bu listede olabilir ama bağlantı iadeleri göndermiyor ya da kampanyalarınızın dayandığı marka alanını atlıyor olabilir. Alanların ve olayların listesini isteyin, size gerekenleri içinde arayın.'},
        {p: 'Tersi de olur. Sisteminiz listede yoktur ama API belgeleri düzgündür. O zaman bağlamak beklediğinizden kısa sürebilir.'},
      ]},
      {h: 'Bağlantıdan neler geçmeli?', blocks: [
        {ul: [
          'Ödenen siparişler: satırları, gerçekten ödenen tutar, mağaza ya da site',
          'Tam ve kısmi iadeler, ilk siparişin numarasıyla',
          'Müşterinin kimliği, her kanalda aynı biçimde',
          'Harcanan puan, ödeme alınmadan önce',
          'E-posta aracı ve mobil uygulama için puan ve kademe değişiklikleri',
        ]},
        {p: 'Dördüncü madde diğerlerinden farklı. Öbürleri birkaç saniye geç gelebilir. Puan harcanırken müşteri beklediği için cevap o anda gelmeli, bunu ayrıca deneyin.'},
      ]},
      {h: 'İmzadan önce yapılacak denemeler', blocks: [
        {ol: [
          'Test ortamında bağlantıdan gerçek bir sipariş ve bir kısmi iade geçirin.',
          'Aynı siparişi iki kez gönderin, puan bir kez verilmeli.',
          'Bağlantıyı on dakika kapatın, o arada gelen siparişlere ne olduğuna bakın.',
          'Bağlantı durduğunda kime, nasıl haber verildiğini sorun.',
          'Gelecek yıl değişikliği kimin yapacağını yazın: siz mi, sağlayıcı mı, ajans mı?',
        ]},
      ]},
      {h: 'Bağlantıyı yapay zekâ yazabilir mi?', blocks: [
        {p: 'Tanım dosyasında işin büyük bölümünü yapabilir, çünkü dosyanın biçimi belli ve kontrol edilebiliyor. Asistana API belgesini ve dosyanın kurallarını verin, sonra kontrolü çalıştırıp çıkan hataları ona geri iletin. Dosyanın hangi adreslere bağlandığını ve ne yazdığını yine bir insan okumalı, test siparişleriyle de denenmeli. Online mağaza bağlama rehberimizde bunu adım adım anlattık.'},
      ]},
      {h: 'Ino Loyalty\'de bağlantı kurmak', blocks: [
        {p: 'Ino Hub\'dan onaylı bir tanım seçebilir, bir tanımı kendi alanlarınıza göre değiştirebilir ya da API belgesinden yenisini yazdırabilirsiniz. E-ticaret altyapınız hiçbir listede yoksa tanımını kendiniz yazıp kendi ortamınıza kurabilirsiniz.'},
        {p: 'Dosyanın hangi adrese bağlanacağını ve ne yazacağını kurulumdan önce ekranda görüyorsunuz. Dosyada program kodu yok, puan hesabı her zaman Ino Loyalty\'de.'},
      ]},
    ],
    faq: [
      ['Bir bağlantı ne kadar sürer?', 'Belgelere, test erişimine ve karşı sistemin sahibinin ne kadar çabuk cevap verdiğine bağlı. Firmadan ilk test siparişi için bir tarih isteyin. Bu tarih, bütün proje için verilen tahminden daha çok işinize yarar.'],
      ['Kasa yazılımımız eski ve API\'si yok, ne yapabiliriz?', 'Günün satışlarını dosya olarak verebiliyorsa puanlar her gün o dosyadan yazılabilir. Bu yöntemle müşteri kasada anında puan harcayamaz.'],
      ['Tanım dosyası kodsuz (no-code) araçlarla aynı şey mi?', 'Benzer yanları var. Kodsuz araçta akışı ekranda çiziyorsunuz. Tanım dosyası bir metin olduğu için iki sürümünü karşılaştırabilir, diğer dosyalarınızla saklayabilir ya da asistanınıza düzelttirebilirsiniz.'],
    ],
  },
};
