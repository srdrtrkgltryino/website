import type {Guide, GuideSlug} from './index';

export const tr: Record<GuideSlug, Guide> = {
  'loyalty-program-cost': {
    title: 'Sadakat programının maliyeti nasıl hesaplanır? Örnekli hesap',
    description: 'Üye cirosu, puan değeri ve harcanan puan oranıyla sadakat programının yıllık maliyetini hesaplayın. Örnek hesap ve Ino Loyalty\'de bakacağınız rakamlar.',
    h1: 'Sadakat programının maliyeti nasıl hesaplanır?',
    answer: 'Üyelere yaptığınız yıllık satışı puanın satışa oranıyla, çıkan tutarı da harcanmasını beklediğiniz puan oranıyla çarpın. Kampanya puanlarını ve platform ücretini ekleyin. 50 milyon TL üye cirosu, %2 puan ve %65 harcama oranıyla puanların yıllık maliyeti 650.000 TL olur. Tryino\'nun sadakat platformu Ino Loyalty, üyelerdeki puanı ve bunun TL karşılığını tek ekranda gösterir. Tahmininizi gerçek rakamlarla oradan karşılaştırabilirsiniz.',
    sections: [
      {h: 'Hesap için dört sayı', blocks: [
        {p: 'İlkini satış raporunuzdan alırsınız. İkinci ve üçüncüye siz karar verirsiniz. Sonuncusu, program bir süre çalışana kadar tahmindir.'},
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
        {p: 'Kalan %35, süresi dolan ya da kullanılmayan hesaplarda duran puanlardır. Bütçeyi düşük bir harcama oranına güvenerek kurmayın. Puanı az harcanan program ucuza gelir, fakat müşterinin de programdan pek bir şey almadığını gösterir.'},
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
        {p: 'Ino Loyalty\'de bu rakamlar Puan ekonomisi ekranında durur ve CSV olarak indirilir. Görseldeki sayılar bir demo firmaya ait.'},
      ]},
    ],
    faq: [
      ['Puan oranı yüzde kaç olmalı?', 'Kâr marjınızdan geriye doğru gidin. Yılda karşılayabileceğiniz tutarı üye cirosuna bölün, sonra ortalama bir siparişin kaç TL\'lik puan kazandırdığına bakın. 500 TL\'lik alışverişten 2 TL kazanan müşteri bunu fark etmeyebilir.'],
      ['Puanların süresi dolmalı mı?', 'Süre koymak hem birikecek yükümlülüğü sınırlar hem de üyeye geri gelmesi için bir sebep verir. "Kazandıktan 12 ay sonra biter" kuralını anlatmak kolaydır. Puan bitmeden önce üyeye haber verin.'],
      ['Puanın değerini sonradan değiştirebilir miyiz?', 'Değiştirebilirsiniz, fakat düşürdüğünüzde üyenin kazandığı bir şeyi azaltmış olursunuz. Düşük bir oranla başlayıp kampanyalarla artırmak daha az sorun çıkarır.'],
    ],
  },

  'one-points-balance': {
    title: 'Mağaza ve e-ticarette ortak puan sistemi nasıl kurulur?',
    description: 'Mağazada kazanılan puanı internette harcatmak için gerekenler: müşteriyi tanıma, kasa bağlantısı, internetsiz satış ve denemeler. Ino Loyalty\'den örneklerle.',
    h1: 'Mağaza ve e-ticarette ortak puan nasıl kurulur?',
    answer: 'Puan bakiyesini tek bir yerde tutmanız ve hem online mağazanın hem de kasaların bakiyeyi oradan sorması gerekir. Bunun için müşteriyi iki tarafta da tanıyacağınız bir bilgiye, her sistemden bir bağlantıya ve kasa internetsiz kaldığında ne yapılacağına dair bir kurala ihtiyacınız var. Tryino\'nun sadakat platformu Ino Loyalty bu bakiyeyi tek yerde tutar, mağazanız ve kasalarınız ona bağlanır.',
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
        {p: 'Bazı firmalar önce gece dosyasıyla başlar, üyeler puan toplar. Kasada harcama sonradan eklenir. Bu yolu seçerseniz mağaza ekibine dünkü alışverişin puanının bu sabah görüneceğini anlatın. En çok bu sorulacak.'},
      ]},
      {h: 'Bağlantı kesildiğinde ne olacak?', blocks: [
        {p: 'Kasa satışa devam etmeli. Satışları saklar, bağlantı gelince gerçek satış saatiyle gönderir. Pazar günü yapılan satış sisteme pazartesi ulaşsa bile pazar gününün kampanyasından yararlanmalı, saat bu yüzden gerekli.'},
        {p: 'Puan harcamak biraz daha zor, çünkü aynı puan iki kasada birden kullanılabilir. Ino Loyalty\'de her üyenin bakiyesinin bir bölümünü geceden mağazalara ayırabilirsiniz. İnternetsiz kalan kasa bu bölümü harcatır, online mağaza da ayrılan süre bitene kadar ona dokunmaz.'},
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
        {p: 'Birkaç hafta bir iki mağazada kullanın. Sizin aklınıza gelmeyen durumları mağaza çalışanları bulur.'},
      ]},
      {h: 'Ino Loyalty bunu nasıl yapıyor?', blocks: [
        {p: 'Ino Loyalty\'de her üyenin tek bir hesabı olur. Online mağaza, mobil uygulama ve kasalar aynı bakiyeyi okur, puanı aynı hesaba yazar. Bir sipariş iki kez gönderilirse Ino sipariş numarasını tanır ve bir kez kaydeder.'},
        {p: 'Online mağaza bir tanım dosyasıyla bağlanır. Kasa ise satış sırasında Ino API\'sini çağırabilir ya da satış dosyasını günde bir kez gönderebilir. Dosyayla başlayıp sonradan API\'ye geçerseniz puan kurallarınız ve üye hesaplarınız aynı kalır.'},
      ]},
    ],
    faq: [
      ['Kasaları değiştirmemiz gerekir mi?', 'Çoğu zaman gerekmez. API çağırabilen ya da satışlarını dosya olarak verebilen kasa bağlanabilir.'],
      ['Eski programdaki puanlar ne olacak?', 'Açılış bakiyesi olarak yükleyin ve bir geçerlilik süresi verin. Geçişten önce üyelere eski puanlarının yeni programda kaç TL edeceğini bildirin.'],
      ['Müşteri mağazada üye olabilir mi?', 'Evet. Kasiyer telefon numarasını girebilir ya da müşteri QR kodu okutup formu kendisi doldurur. Kasada sıra varken ikincisi daha hızlı olur.'],
    ],
  },

  'points-on-returns': {
    title: 'İade edilen üründe puan ne olur? Örnekli hesap',
    description: 'Kısmi ve tam iadede puan nasıl geri alınır, harcanmışsa ne yapılır, kampanya puanı nasıl düzeltilir? Örnek hesap ve Ino Loyalty\'deki üç iade politikası.',
    h1: 'İade edilen üründe puan ne olmalı?',
    answer: 'Müşteride kalan ürünlerin puanını yeniden hesaplayın, fazla verileni geri alın. İade, kampanyanın koşulunu bozuyorsa kampanya puanının kalıp kalmayacağına önceden karar verin. Müşteri iade ettiği ürünü puanla ödediyse o puanlar hesabına döner. Tryino\'nun sadakat platformu Ino Loyalty\'de iade politikasını bir kez seçersiniz, iade geldiğinde puan ona göre düzeltilir.',
    sections: [
      {h: 'Üç ürünlük bir örnek', blocks: [
        {p: 'Üye 1.000 TL, 600 TL ve 400 TL\'lik üç ürün alıyor. Programda her 10 TL için 1 puan var. Ayrıca 1.500 TL üzeri sepetlere iki kat puan veriliyor. Üye 200 puan programdan, 200 puan kampanyadan olmak üzere 400 puan kazanıyor. Sonra 600 TL\'lik ürünü iade ediyor.'},
        {p: 'Sepette 1.400 TL kaldı, yani kampanya sınırının altına indi. Kampanya puanı için üç yol var:'},
        {table: {head: ['Kararınız', 'Kalan puan', 'Geri alınan puan'], rows: [
          ['Kampanyayı yeniden hesaplamak', '140', '260'],
          ['Kampanya puanına dokunmamak', '340', '60'],
          ['Kampanya puanından iade edilen ürünün payını almak', '280', '120'],
        ]}},
        {p: 'İlk yöntem firmayı korur, sınırı geçmek için ürün ekleyip sonra iade edenleri önler. İkincisi daha pahalıdır ama müşteriye anlatması kolaydır. Hangisini seçerseniz program koşullarına yazın.'},
      ]},
      {h: 'Puan çoktan harcandıysa', blocks: [
        {p: 'Üye 400 puanın hepsini ertesi gün kullanmış, siz 260 puan geri alacaksınız. Bakiyenin eksiye düşmesine izin verip yeni alışverişlerle kapanana kadar harcamayı durdurabilirsiniz. Ya da bakiyeyi sıfırda bırakır, farkı üstlenirsiniz.'},
        {p: 'Bu durumu baştan önlemek de mümkün. Kazanılan puanı iade süresi bitene kadar beklemede tutarsınız. İade süreniz 14 günse üye puanını görür, 14 gün sonra harcar. İadenin çok olduğu giyimde işe yarar. Markette ise müşteriyi gereksiz yere bekletir.'},
      ]},
      {h: 'Müşteri puanla ödediyse', blocks: [
        {p: 'Puanla ödenen kısmı puan olarak, kalanını para olarak iade edin. Puanın geçerlilik tarihine de bakın. İade sürerken tarihi geçtiyse üyeye 30 gün gibi bir ek süre vermek gerekir.'},
        {p: 'Kuponda da benzer bir karar var. Siparişi siz iptal ettiyseniz ya da ürün kusurluysa kuponu geri verin. Müşteri yalnızca vazgeçtiyse birçok program kuponu yeniden vermez.'},
      ]},
      {h: 'Ino Loyalty bunu nasıl yapıyor?', blocks: [
        {p: 'Program ayarlarında üç hazır iade politikası var: müşteri dostu, dengeli ve sıkı. Birini seçip ayrıntılarını değiştirebilirsiniz. Varsayılan olan dengeli politika kampanyayı yeniden hesaplar, eksi bakiyeye izin verir, iadeyle dönen ve tarihi geçmiş puana 30 gün ek süre tanır. İsterseniz bir kampanyaya kendi iade kuralını verirsiniz.'},
        {p: 'Mağazanız ya da kasanız iadeyi tamamlamadan önce sonucu Ino\'ya sorabilir. Çalışan, geri ödenecek tutarı ve puanı müşteri onaylamadan önce ekranda görür.'},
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
        {p: 'Tek bir online mağazanız ve tek bir puan kuralınız varsa büyük bir platforma ihtiyacınız olmayabilir. E-ticaret altyapınızın uygulama mağazasındaki bir uygulama işinizi görür. Üye ve puan kayıtlarınızı düzenli tutarsanız ileride taşınmak da kolay olur.'},
      ]},
      {h: 'Ino Loyalty bu soruların bir kısmına ne cevap veriyor?', blocks: [
        {ul: [
          'Kampanya: Ekibiniz beş adımda kendisi hazırlar ya da fikrini bir cümleyle yazar, taslağı Ino AI çıkarır.',
          'Deneme: Kampanyayı müşteriler görmeden önce örnek bir sepette denersiniz.',
          'Onay: Kampanya, onay yetkisi olan biri onayladıktan sonra yayına girer.',
          'İade: Üç politikadan birini seçer, ayrıntılarını değiştirirsiniz. Müşteride kalan ürünlerin puanı yeniden hesaplanır.',
          'Bağlantılar: E-ticaret altyapısı, kasa ve pazarlama araçları kendinizin de düzenleyebileceği bir tanım dosyasıyla bağlanır.',
          'Üye verisi: Tryino\'nun bulutunda ya da kendi Azure hesabınızda durabilir.',
          'Veri talepleri: Silme ve bilgi talepleri, kalan yasal süreyle birlikte tek ekranda listelenir.',
        ]},
      ]},
    ],
    faq: [
      ['Kendimiz yazsak olmaz mı?', 'Puan kazandırmayı yazmak kısa sürer. Asıl zaman iadelere, süresi dolan puanlara, çakışan kampanyalara, internetsiz kasalara ve veri taleplerine gider. Sonrasında birinin bakımını da yapması gerekir. Bu işe ayıracak bir ekibiniz varsa düşünülebilir.'],
      ['Programa başlamak ne kadar sürer?', 'En çok bağlantılara ve kurallarda ne kadar çabuk anlaştığınıza bağlı. Firmadan sizin yapmanız gereken işlerin listesini isteyin, gecikme genellikle orada olur.'],
      ['Ino Loyalty bu sorulara ne cevap veriyor?', 'Listeyi demoya getirin, soruları ekranda tek tek cevaplayalım. Yapamadığımız bir şey varsa onu da söyleriz.'],
    ],
  },

  'ai-loyalty-campaign': {
    title: 'Yapay zekâ ile sadakat kampanyası nasıl hazırlanır?',
    description: 'Ino Loyalty\'de adım adım örnek: alışverişi bırakan üyeleri bulma, bir cümleden kampanya taslağı çıkarma, sepette deneme, onay ve kontrol grubuyla ölçme.',
    h1: 'Yapay zekâ ile sadakat kampanyası hazırlamak',
    answer: 'Yapay zekâ müşteri grubu bulurken, fikrinizi kampanya taslağına çevirirken ve sonucu özetlerken işe yarar. Üye sayısı ve maliyet sadakat sisteminizden gelmeli, kampanyayı da bir kişi onaylamalı. Aşağıda bu adımları Ino Loyalty ekranlarında görebilirsiniz.',
    sections: [
      {h: '1. Müşteri grubunu bulun', blocks: [
        {p: 'Ino Console\'da Segmentler ekranını açıp "Ino AI ile keşfet" düğmesine basın. Sistem üyelerin alışverişlerini tarar, Ino AI içlerinden birkaç grup seçer ve her biri için bir kampanya önerir.'},
        {shot: 'discover', alt: 'Ino AI\'ın önerdiği müşteri grupları. 90 gündür alışveriş yapmayan yaklaşık 860 düzenli müşteri de listede'},
        {p: 'Demo firmamızda çıkan gruplardan biri "Uzaklaşan sadık üyeler". Son bir yılda en az üç alışveriş yapmış, 90 gündür gelmeyen yaklaşık 860 kişi. Kural kartın üzerinde yazıyor, istediğiniz grubun bu olup olmadığına bakın. Uygunsa segment olarak kaydedin.'},
      ]},
      {h: '2. Ne sunacağınızı yazın', blocks: [
        {p: 'Yeni bir kampanya açıp bir cümleyle anlatın. Örneğin "Hafta sonu Gold üyelere dış giyimde iki kat puan".'},
        {shot: 'campaign-ai', alt: 'Ino AI\'ın bir cümleden çıkardığı kampanya taslağı. Kategori, günler, tarihler ve kademe doldurulmuş'},
        {p: 'Ino AI kategoriyi, günleri, hedef kitleyi ve ödülü doldurur. Cümlede yazmayan ama kendi seçtiği şeyleri de listeler. Görseldeki örnekte bitiş tarihi verilmediği için kampanyayı 30 günlük kurmuş. Bu listeyi mutlaka okuyun, söylemediğiniz bir tarih kolayca gözden kaçar.'},
        {p: 'Cümleye ne kadar bilgi koyarsanız tahmine o kadar az iş kalır. Grubu, ürünleri, ödülü, tarihleri ve bütçeyi yazın.'},
      ]},
      {h: '3. Örnek sepette deneyin', blocks: [
        {p: 'Test sepetine birkaç ürün koyup üyenin ne kazanacağına bakın. Bir sepet sınırın biraz altında, biri biraz üstünde olsun. Bir tanesine de kampanyaya girmemesi gereken bir ürün ekleyin.'},
        {shot: 'test', alt: 'Ino Console\'da kampanyanın test adımı, örnek sepet ve sonucu'},
      ]},
      {h: '4. Onaya gönderin', blocks: [
        {p: 'Onaydan önce Ino, son 200 sepeti bu kampanyayla dener. Onaylayacak kişi aylık beklenen maliyeti, kampanyanın kaç sepette geçerli olduğunu ve hangi kampanyalarla çakıştığını kısa bir özetten okur.'},
        {shot: 'approval', alt: 'Onaylayıcı özeti, beklenen maliyet, bütçe uyarısı ve çakışan kampanyalar'},
        {p: 'Özetin altındaki uyarılar sistemin kendi hesabından gelir. Üstteki metni Ino AI yazar ve yanılabilir. Onaylayan kişi ikisini de okumalı.'},
      ]},
      {h: '5. Sonuca bakın', blocks: [
        {p: 'Kampanyayı kurarken bir kontrol grubu ayırın. Bu üyeler tekliften yararlanmaz. Teklif alanların %12\'si, kontrol grubunun %9\'u geri geldiyse kampanyanın getirdiği yaklaşık %3\'tür. Kontrol grubu olmasaydı %12\'nin hepsini kampanyaya yazacaktınız.'},
        {p: 'Kampanya sürerken Ino AI\'dan inceleme isteyebilirsiniz. Demo örneğinde bütçenin yaklaşık dokuz günde biteceğini yazıyor ve sınırı yükseltmeyi öneriyor. Bu öneri de onaylayacak kişiye gidiyor.'},
      ]},
    ],
    faq: [
      ['Ino AI kampanyayı kendisi başlatabilir mi?', 'Hayır. Taslağı hazırlar, kampanyayı onay yetkisi olan bir kişi başlatır.'],
      ['Taslakta en çok ne yanlış çıkar?', 'Tarih aralığı, fazla geniş seçilmiş kategori ve unutulan üye başına sınır. Örnek sepet ve seçimler listesi bunları yakalamak için var.'],
      ['Kontrol grubu ne kadar büyük olmalı?', 'Yüzde on ile başlanabilir. Birkaç yüz üyelik bir kampanyada sonuç tesadüfen de oynar, bu yüzden yalnız büyük farkları dikkate alın.'],
    ],
  },

  'connect-online-shop': {
    title: 'E-ticaret sitesini sadakat programına bağlama, adım adım',
    description: 'Online mağazayı tek bir tanım dosyasıyla Ino Loyalty\'ye bağlama örneği: dosyayı oluşturma, yapay zekâ asistanına doldurtma, kontrol ve ilk test siparişleri.',
    h1: 'E-ticaret sitesi sadakat programına nasıl bağlanır?',
    answer: 'Mağazanızın ödenen siparişleri ve iadeleri sadakat sistemine bildirmesi gerekir. Ino Loyalty\'de bu bildirimleri tek bir tanım dosyasında anlatırsınız. Dosyayı hazır bir iskeletten oluşturur, mağazanızın alan adlarını yazar, bir komutla kontrol edip test ortamına kurarsınız.',
    sections: [
      {h: 'Neler gerekiyor?', blocks: [
        {ul: [
          'API\'si olan ve sipariş ödendiğinde ya da iade edildiğinde bildirim (webhook) gönderebilen bir e-ticaret altyapısı',
          'Bu altyapının API belgesi ve deneme mağazası için bir API anahtarı',
          'Ino Loyalty test ortamı ve o ortamın API anahtarı',
          'Terminal kullanabilen biri',
        ]},
        {p: 'Önce Ino Hub\'a bakın. Altyapınız için onaylı bir tanım varsa Ino Console\'dan kurarsınız, bu rehberin çoğuna gerek kalmaz.'},
      ]},
      {h: '1. Dosyayı oluşturun', blocks: [
        {code: 'brew install tryinoteam/tap/ino\nino connector definition new ./magazam --id local_magazam --kind ecommerce'},
        {p: 'İkinci komut bir klasör açar. İçinde connector.json ve alanları açıklayan RULES.md bulunur. İskelet, Ino\'nun kontrolünden geçen haliyle gelir. Yani çalışan bir dosyayı değiştirerek ilerlersiniz.'},
      ]},
      {h: '2. Mağazanızın alanlarını yazın', blocks: [
        {p: 'Mağazadan gelen her bildirimin karşısına Ino\'da yapılacak işlem yazılır. Aşağıdaki örnekte ödenen sipariş satışa dönüşüyor, sipariş numarası da order.code alanından okunuyor.'},
        {code: '"routes": [{\n  "topics": ["orders/paid"],\n  "operation": "transaction.create",\n  "payload": {\n    "order_number": { "from": "order.code" }\n  }\n}]'},
        {p: 'Dosyayı kendiniz doldurabilir ya da bir yapay zekâ asistanına verebilirsiniz. Klasörü Claude Code gibi bir araçta açın, altyapının API belgesini ekleyin ve RULES.md\'ye uyarak connector.json dosyasını tamamlamasını isteyin. Öncesinde ino agent setup komutunu çalıştırırsanız asistan için hazırladığımız talimatlar da kurulur.'},
        {p: 'API anahtarını dosyaya yazmayın. Onu kurulum sırasında gireceksiniz.'},
      ]},
      {h: '3. Kontrol edin', blocks: [
        {code: 'ino connector package check ./magazam/connector.json'},
        {p: 'Komut bütün hataları tek seferde listeler ve dosyanın neresinde olduklarını gösterir. Listeyi asistana geri verin, kontrol geçene kadar tekrarlayın.'},
      ]},
      {h: '4. Test ortamına kurun', blocks: [
        {code: 'ino connector package save ./magazam/connector.json\nino connector package preview local_magazam 1.0.0 \\\n  --set baseUrl=https://test.magazam.com --set channel=WEB'},
        {p: 'Önizleme, dosyanın hangi adrese bağlanacağını, hangi işlemleri yazacağını ve mağazaya hangi olayları göndereceğini listeler. Listeyi okuduktan sonra önizlemenin verdiği kodla ino connector package install komutunu çalıştırın. Liste değişirse eski kod geçersiz olur, yeniden bakmanız gerekir.'},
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
        {p: 'Bazı altyapılara yalnız kendi yazılım kütüphaneleriyle ulaşılır, bazıları da HTTP dışında bir protokol kullanır. Bunlar için sunucunuzda çalışan ve Ino API\'sini çağıran küçük bir bağlayıcı yazılır. Komut satırı aracı Node.js, Python ya da C# ile bir başlangıç projesi oluşturabilir.'},
      ]},
    ],
    faq: [
      ['Kendi dosyamızı Ino Console\'dan kurabilir miyiz?', 'Bugün kendi yazdığınız dosyalar komut satırından kuruluyor. Ino Console, Ino Hub\'daki onaylı tanımları kurar.'],
      ['E-ticaret altyapısı API\'sini değiştirirse ne yaparız?', 'Dosyayı düzeltip sürüm numarasını yükseltir, yeni sürümü önce test ortamına kurarsınız. Puan kurallarınız ve üye kayıtlarınız bundan etkilenmez.'],
      ['Dosya puan kurallarımızı değiştirebilir mi?', 'Hayır. Dosya sepeti ve siparişi iletir. Puanı ve indirimi, programınızdaki kurallara göre Ino hesaplar.'],
    ],
  },

  'loyalty-from-claude': {
    title: 'Sadakat programını Claude ile yönetmek (MCP) · Ino Loyalty',
    description: 'Claude\'u MCP ile Ino Loyalty\'ye bağlayın, kampanya sonuçlarını Türkçe sorun, kampanya ve segment taslağı hazırlatın. Kurulum komutları, örnek sorular ve sınırlar.',
    h1: 'Sadakat programını Claude ile yönetmek',
    answer: 'Ino Loyalty\'nin bir MCP sunucusu var. MCP, Claude gibi asistanların başka yazılımlara bağlanma yöntemi. Bağlandıktan sonra Claude\'a kampanya sonuçlarını sorabilir, program kurallarınıza baktırabilir, kampanya ve segment taslağı hazırlatabilirsiniz. Kampanyanın başlaması için yine Ino Console\'da onay gerekir.',
    sections: [
      {h: 'Kurulum', blocks: [
        {p: 'Ino komut satırı aracı ve yetkisi olan bir Ino Loyalty kullanıcısı yeterli. İlk denemeyi test ortamında yapın.'},
        {code: 'brew install tryinoteam/tap/ino\nino login --base-url https://api.inoloyalty.com/t/firma-kodunuz\nino agent setup --client claude-desktop --remote'},
        {p: 'İkinci komut tarayıcıyı açar, iş hesabınızla giriş yaparsınız. Claude da yalnız sizin rolünüzün izin verdiği bilgilere ulaşır. Son komut Ino\'yu Claude\'un ayarlarına ekler ve eski ayarların yedeğini alır. Sohbete API anahtarı yapıştırmanız gerekmez.'},
      ]},
      {h: 'Neler sorabilirsiniz?', blocks: [
        {ul: [
          '"Geçen ay biten kampanyalar nasıl gitti? Tablo yap."',
          '"Bu yıl en çok büyüyen kademe hangisi?"',
          '"Bizde puan kazanma ve harcama kuralları neler?"',
          '"İki kez kahve almış ama son 45 gündür almamış üyelerden segment oluştur."',
          '"Bu üyelere sonraki alışverişlerinde 100 puan veren, üç hafta sürecek bir kampanya taslağı hazırla."',
        ]},
        {p: 'Teknik ekip de kullanabilir. Bir isteğin neden hata verdiğini ya da kupon kullanıldığında hangi olayın gönderildiğini sorduklarında Claude, Ino belgelerine ve kayıtlarına bakıp yanıtlar.'},
      ]},
      {h: 'Bir örnek', blocks: [
        {p: 'Pazartesi toplantısına hazırlandığınızı düşünün. Geçen ayın kampanyalarını istiyorsunuz ve birinin en çok iki mağazada kullanıldığını görüyorsunuz. O üyelerin hangi kademelerde olduğunu soruyorsunuz. Sonra aynı kampanyanın diğer mağazalar için, gelecek cuma başlayacak bir taslağını istiyorsunuz.'},
        {p: 'Taslak Ino Console\'da sizin adınızla açılıyor. Örnek bir sepette deneyip onay için arkadaşınıza gönderiyorsunuz. O onaylamadan müşterilere bir şey yansımıyor.'},
      ]},
      {h: 'Neleri yapmaz?', blocks: [
        {ul: [
          'Kampanya onaylamaz.',
          'Canlı ortamda yalnız taslak yazar. Diğer değişiklikleri test ortamında yapabilir.',
          'Üyelerin adını ve iletişim bilgilerini görmez, bu alanlar maskelidir.',
          'Sadakat verinizle çalışır. Bir mağaza tadilat için bir hafta kapalı kaldıysa satışın neden düştüğünü siz söylemeden bilemez.',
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
      ['Başka asistanlarla çalışır mı?', 'MCP destekleyen asistanlarla çalışır. Kurulum komutu Claude Desktop, Claude Code, Cursor ve VS Code için hazır.'],
      ['Bu bağlantıyı kapatabilir miyiz?', 'Evet. Bağlantı ortam bazında kapatılabilir. Rolü kaldırılan kişi asistan üzerinden de erişemez.'],
      ['Yazılımcı olmak gerekir mi?', 'Kurulum üç komut. Sonrasında yalnız sohbete yazarsınız.'],
    ],
  },

  'loyalty-app-or-platform': {
    title: 'Sadakat uygulaması mı, platformu mu, kendi yazılımınız mı?',
    description: 'E-ticaret altyapısının modülünü, sadakat uygulamasını, Ino Loyalty gibi bir sadakat platformunu ve kendi yazılımınızı karşılaştırın. Hangisi kime yeter?',
    h1: 'Sadakat uygulaması mı, sadakat platformu mu, kendi yazılımınız mı?',
    answer: 'Tek bir online mağazanız ve basit bir puan kuralınız varsa e-ticaret altyapınızın modülüyle ya da bir uygulamayla başlayın. Müşteriniz hem mağazadan hem siteden alıyorsa, kampanyalarda onay adımı gerekiyorsa ya da kendi sistemlerinizi bağlayacaksanız sadakat platformuna bakın. Kendi yazılımınızı yazmak, ona yıllarca bakacak bir ekibi olan firmalara uyar. Tryino\'nun geliştirdiği Ino Loyalty bu tür bir platformdur, Shopify mağazaları için ayrı bir Ino Loyalty uygulaması da var.',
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
        {p: 'İlk sürüm çabuk çıkar: bir bakiye tablosu ve siparişe puan ekleyen bir kural. Sonra müşteri, bir kısmını puanla ödediği siparişin yarısını iade eder. Puanların süresi dolmaya başlar. Aynı sepete iki kampanya uyar. Bir mağaza öğleden sonrayı internetsiz geçirir. Muhasebe, yıl sonunda kullanılmayan puanların kaç lira ettiğini sorar.'},
        {p: 'Bunların hepsi çözülür. Kendi yazılımınızı hazır bir ürünün fiyatıyla karşılaştırırken bu işleri de hesaba katın. Üçüncü yılda bakımını kimin yapacağını da yazın.'},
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
    answer: 'Çoğu firma için sağlayıcının bulutu daha kolay, çünkü sunucu, güncelleme ve yedek işi sağlayıcıda kalır. Şirket kuralınız, bir sözleşme ya da bağlı olduğunuz kurum üye verisinin kendi hesabınızda durmasını istiyorsa kurulumu kendi bulut hesabınızda yaptırın. O zaman sunucu faturasını siz ödersiniz, BT\'de de bu hesaba bakacak biri gerekir. Ino Loyalty kendi Azure hesabınıza kurulabilir, bu seçeneğin adı Ino Private.',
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
        {p: 'Ino Private\'ta kurulum sizin Azure hesabınızdadır. Üyeler, puanlar, siparişler, kampanyalar ve API anahtarları orada kalır. Tryino\'ya lisans ve sürüm bilgisi, sistemin çalışıp çalışmadığı, ortamların listesi, yönetici kullanıcıların adı, e-postası ve rolü gelir.'},
        {p: 'Kurulum dışarı doğru tek bir güvenli bağlantı açar, ağınıza giriş izni vermezsiniz. Ino AI da kendi Azure hesabınızdaki dil modelini kullanır.'},
      ]},
    ],
    faq: [
      ['Ortak bulut üye verisi için güvenli mi?', 'Olabilir. Her müşterinin veritabanının ayrı olup olmadığını, sağlayıcıda veritabanını kimlerin açabildiğini, erişimlerin nasıl kaydedildiğini ve son güvenlik testinin tarihini sorun. Ino Cloud\'da her firmanın veritabanı ayrıdır.'],
      ['KVKK kendi bulut hesabımızı zorunlu kılar mı?', 'KVKK kişisel verinin nasıl işleneceğine ve yurt dışına aktarılacağına dair koşullar koyar, bunlar her kurulum şeklinde geçerlidir. Sizin durumunuzda belirli bir konumun gerekip gerekmediğini hukukçunuza sorun.'],
      ['Kendi veri merkezimizde çalışır mı?', 'Ino Loyalty bugün Azure\'a kuruluyor. Başka bir ihtiyacınız varsa yazın, neyin mümkün olduğunu söyleyelim.'],
    ],
  },

  'connecting-loyalty-to-your-systems': {
    title: 'Sadakat entegrasyonu: hazır bağlantı, özel yazılım, tanım dosyası',
    description: 'Sadakat platformunu e-ticaret altyapısına, kasaya, ERP\'ye ve e-posta aracına bağlamanın üç yolu ve Ino Loyalty\'de tanım dosyasının nasıl çalıştığı.',
    h1: 'Sadakat platformunu sistemlerinize bağlamanın üç yolu',
    answer: 'Hazır bir bağlantı kurabilir, yazılımcıya özel entegrasyon yazdırabilir ya da bağlantıyı sadakat platformunun çalıştırdığı bir tanım dosyasında tarif edebilirsiniz. Kullandığınız alanları karşılıyorsa hazır bağlantı en kısa yoldur. Özel yazılım her şeyi yapar ama bakım ister. Tanım dosyasını değiştirmek daha kolaydır, karşı sistemin API\'si olması gerekir. Tryino\'nun sadakat platformu Ino Loyalty\'de bağlantılar tanım dosyasıyla kurulur.',
    sections: [
      {h: 'Üç yolun karşılaştırması', blocks: [
        {table: {head: ['', 'Hazır bağlantı', 'Özel entegrasyon', 'Tanım dosyası'], rows: [
          ['Nedir?', 'Adı belli bir ürün için bitmiş bağlantı', 'Size özel yazılan program', 'Hangi alanın ve olayın ne anlama geldiğini yazan metin dosyası'],
          ['Kim hazırlar?', 'Sağlayıcı ya da bir partner', 'Yazılımcınız ya da ajansınız', 'Ekibiniz, bir partner ya da API belgesini okuyan yapay zekâ asistanı'],
          ['Nerede çalışır?', 'Genellikle sağlayıcıda', 'Sizin baktığınız bir sunucuda', 'Sadakat platformunun içinde'],
          ['Bir alan değişince?', 'Sağlayıcıyı beklersiniz', 'Yazılımcı kodu değiştirip yayına alır', 'Dosyayı düzenler, yeni sürümü kurarsınız'],
          ['Nerede yetmez?', 'Hazırlayanın düşünmediği alan ve akışlarda', 'Yazan kişi ayrıldığında', 'API\'si olmayan ya da kendine özgü protokol kullanan sistemlerde'],
        ]}},
        {p: 'Ino Loyalty\'de bağlantılar tanım dosyasıyla kurulur, yazıyı bunu bilerek okuyun. Diğer iki yolu da kullanıyoruz: Ino Hub\'da olduğu gibi kurabileceğiniz onaylı tanımlar var, bazı sistemlere de küçük bir bağlayıcı yazmak gerekiyor.'},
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
        {p: 'Tanım dosyasında işin büyük bölümünü yapabilir, çünkü dosyanın biçimi belli ve kontrol edilebiliyor. Asistana API belgesini ve dosyanın kurallarını verirsiniz, kontrolü çalıştırır, çıkan hataları ona geri iletirsiniz. Dosyanın hangi adreslere bağlandığını ve ne yazdığını yine bir insan okumalı, test siparişleriyle de denenmeli. Online mağaza bağlama rehberimizde bunu adım adım anlattık.'},
      ]},
      {h: 'Ino Loyalty\'de bağlantı nasıl kurulur?', blocks: [
        {p: 'Ino Hub\'dan onaylı bir tanım seçebilir, bir tanımı kendi alanlarınıza göre değiştirebilir ya da API belgesinden yenisini yazdırabilirsiniz. E-ticaret altyapınız hiçbir listede yoksa tanımını kendiniz yazıp kendi ortamınıza kurarsınız.'},
        {p: 'Ino Loyalty, dosyanın hangi adrese bağlanacağını ve ne yazacağını kurulumdan önce gösterir. Dosyada program kodu bulunmaz, puanı her zaman Ino Loyalty hesaplar.'},
      ]},
    ],
    faq: [
      ['Bir bağlantı ne kadar sürer?', 'Belgelere, test erişimine ve karşı sistemin sahibinin ne kadar çabuk cevap verdiğine bağlı. Firmadan ilk test siparişi için bir tarih isteyin. Bu tarih, bütün proje için verilen tahminden daha çok işinize yarar.'],
      ['Kasa yazılımımız eski ve API\'si yok, ne yapabiliriz?', 'Günün satışlarını dosya olarak verebiliyorsa puanlar her gün o dosyadan yazılabilir. Bu yöntemle müşteri kasada anında puan harcayamaz.'],
      ['Tanım dosyası kodsuz (no-code) araçlarla aynı şey mi?', 'Benzer yanları var. Kodsuz araçta akışı ekranda çizersiniz. Tanım dosyası ise metindir: iki sürümünü karşılaştırabilir, diğer dosyalarınızla saklayabilir, bir asistana düzelttirebilirsiniz.'],
    ],
  },
};
