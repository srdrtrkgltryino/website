// Industry pages: one entry per sector, English and Turkish written separately. Every example uses conditions and rewards
// the campaign editor offers today; keep it that way when adding a sector.
import type {Lang} from '../i18n';

export type Industry = {
  name: string;
  short: string; // menu and overview line
  title: string;
  description: string;
  h1: string;
  lead: string;
  topics: [string, string][];
  examples: [string, string][]; // when → what the member gets
  faq: [string, string][];
};

export const industrySlugs = ['grocery', 'beauty', 'fashion', 'sports-clubs', 'shopping-malls', 'cafes-restaurants', 'home-furniture', 'electronics'] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

const en: Record<IndustrySlug, Industry> = {
  grocery: {
    name: 'Grocery and supermarkets',
    short: 'Weighed goods, weekly offers and quick tills',
    title: 'Loyalty platform for grocery stores and supermarkets · Ino Loyalty',
    description: 'Run a grocery loyalty program with Ino Loyalty: points at the till, offers on goods sold by weight, and sales that continue when the connection drops.',
    h1: 'Loyalty for grocery stores and supermarkets',
    lead: 'Grocery customers come often and spend a little each time, so the points have to be right at the till. Ino Loyalty also calculates them for goods sold by weight.',
    topics: [
      ['Goods sold by weight or volume', 'Fruit, meat and nuts are recorded in kilograms, milk and oil in litres. You can set an offer for anyone who buys more than 2 kg. If a customer returns 125 grams, the points are corrected for that amount.'],
      ['Products outside the program', 'Mark a product or a whole category, such as tobacco, in your catalog. Those lines earn no points, get no discount and cannot be paid for with points.'],
      ['When the till loses its connection', 'Sales go on. The till keeps the transactions and sends them with their original sale time once it is back online.'],
      ['Weekly offers', 'Choose the days, hours and stores for each offer. The campaign calendar shows which ones run in the same week.'],
    ],
    examples: [
      ['On Tuesday and Wednesday, a member spends $20 or more on fruit and vegetables', 'Double points on those items'],
      ['Three packs of pasta in the same basket', 'The cheapest one is free'],
      ['A member who has not shopped for 30 days comes back', '150 extra points on that basket'],
    ],
    faq: [
      ['Do we need to replace our till system?', 'No. The till connects through the API or with a definition file. If there is no ready definition for your system, a new one can be written from its API documentation.'],
      ['What if the customer does not carry a card?', 'The cashier can find the member by mobile phone number. Members can also keep the card in Apple Wallet.'],
    ],
  },
  beauty: {
    name: 'Beauty and cosmetics',
    short: 'Repeat purchases, brand offers and birthday months',
    title: 'Loyalty platform for beauty and cosmetics retailers · Ino Loyalty',
    description: 'Ino Loyalty for beauty shops: find customers whose product should have run out, run offers by brand, and give top members their own benefits.',
    h1: 'Loyalty for beauty and cosmetics shops',
    lead: 'A moisturiser lasts two or three months. Ino Loyalty shows you who has not bought a new one, and lets you prepare an offer for them.',
    topics: [
      ['Customers who are due to buy again', 'Build a segment of members who bought skin care in the last six months but not in the last 60 days. It is refreshed on its own, and you can use it in a campaign.'],
      ['Offers by brand and product detail', 'Campaigns can target a brand, a category or a detail in your catalog, such as skin type or shade.'],
      ['Benefits for your best customers', 'Give each tier its own benefits, for example more points on skin care or a voucher every three months.'],
      ['Gifts with purchase', 'Add a sample or a travel size to baskets over an amount you choose. You can try the rule on a sample basket before it goes live.'],
    ],
    examples: [
      ['Two different products from the same brand in one basket', 'A free travel size from that brand'],
      ['A purchase in the member’s birthday month', 'Double points on the whole basket'],
      ['A member bought skin care before, but not in the last 60 days', '15% off their next skin care purchase'],
    ],
    faq: [
      ['Can we use our own customer information, such as skin type?', 'Yes. You can add your own fields to the member record and use them in segments and campaigns. Collect only what your customer has agreed to share.'],
      ['Does it work for both our shops and our website?', 'Yes. The member has one points balance and one tier. Points earned online can be spent in the shop.'],
    ],
  },
  fashion: {
    name: 'Fashion and textile',
    short: 'Seasons, returns, and shops and web together',
    title: 'Loyalty platform for fashion and textile retailers · Ino Loyalty',
    description: 'Ino Loyalty for fashion retail: points that follow returns, early access for tiers, offers by season or category, and one balance for shops and the web.',
    h1: 'Loyalty for fashion and textile brands',
    lead: 'Fashion has a lot of returns. When a customer keeps two items and sends one back, Ino Loyalty works out the points and the discount again for what they kept.',
    topics: [
      ['Partial returns', 'Points earned on the returned item are taken back and points spent on it are given back. You choose in advance what happens to a campaign discount when the basket no longer qualifies.'],
      ['Season offers', 'Set offers by category, brand or a catalog detail such as season or colour. A campaign stops on its end date without anyone having to remember it.'],
      ['Early access', 'Open a sale to a higher tier a few days before everyone else, with a separate campaign for that tier.'],
      ['Shops and the web together', 'Someone who buys online and returns in the shop is the same member in both places. Their history is on one page.'],
    ],
    examples: [
      ['Weekend, denim category, online and in shops', 'Double points on denim'],
      ['A gold member shops in the two days before the sale starts', 'The sale discount, early'],
      ['Three items from the new collection in one basket', '20% off the cheapest item'],
    ],
    faq: [
      ['What happens to points if the whole order is returned?', 'Earned points are taken back and spent points are returned to the member. Points can also wait until your return period is over before they can be used.'],
      ['Can one program cover several brands?', 'Yes. Offers can be limited to a brand, a store or a group of stores, while members keep a single balance.'],
    ],
  },
  'sports-clubs': {
    name: 'Sports clubs',
    short: 'Fan shops, match days and season ticket holders',
    title: 'Fan loyalty platform for sports clubs · Ino Loyalty',
    description: 'Ino Loyalty for sports clubs: one fan account for the stadium shop, online store and ticketing, with match day offers and season ticket benefits.',
    h1: 'Loyalty for sports clubs and their fans',
    lead: 'A fan may buy a ticket, a scarf at the stadium and a shirt online in the same month. With Ino Loyalty all three can count towards one fan account.',
    topics: [
      ['Shop, online store and tickets', 'Your fan shops and online store connect as sales channels. Your ticketing system can send its sales in the same way, through the API or with a definition file.'],
      ['Match day offers', 'Limit an offer to the stadium shop and to the hours around the match. Outside those hours it does not apply.'],
      ['Season ticket holders', 'Mark season ticket holders on the member record and give them their own tier or offers. A tier can be given by hand with an end date, for example the last day of the season.'],
      ['Years of membership', 'Offers can depend on how long someone has been a member, so a supporter of ten years can get something a new member does not.'],
    ],
    examples: [
      ['Match day, stadium shop, from three hours before kick-off', 'Double points on scarves and shirts'],
      ['A season ticket holder buys the new shirt in its first week', 'A free printed name'],
      ['A fan brings a friend, and the friend places a first order', '500 points for the fan, a welcome voucher for the friend'],
    ],
    faq: [
      ['Can fans see their points in the club’s own app?', 'Yes. Your app can show the balance, tier and vouchers through the API, in the club’s design. Members can also add a card in club colours to Apple Wallet.'],
      ['Can points be spent on tickets?', 'If your ticketing system can call the API, yes. You decide where points can be spent and how much of a purchase they can cover.'],
    ],
  },
  'shopping-malls': {
    name: 'Shopping malls',
    short: 'One membership across the mall’s stores',
    title: 'Loyalty platform for shopping malls · Ino Loyalty',
    description: 'Ino Loyalty for shopping malls: one membership across tenants, purchases sent from your mall app, offers by store and invitation-only tiers.',
    h1: 'Loyalty for shopping malls',
    lead: 'A mall usually does not see what its visitors buy, because the sale happens at the tenant’s till. With Ino Loyalty we therefore start with how the purchases reach the program.',
    topics: [
      ['How purchases reach the program', 'Your mall app can read the receipt and send the purchase to Ino Loyalty through the API. A tenant that is willing to share sales can also connect its till directly.'],
      ['Offers with tenants', 'Each tenant is a store in the program. An offer can apply to one store, or to a group such as restaurants or children’s wear.'],
      ['Invitation-only tiers', 'You can place a member in a tier by hand and set an end date. The reason and the person who did it are kept in the tier history.'],
      ['Knowing your visitors', 'Segments show who shops in which stores and how often, and who has stopped coming.'],
    ],
    examples: [
      ['Purchases at three different stores in a month', 'A voucher for the food court'],
      ['A weekday purchase before noon', 'Double points'],
      ['A member spends over the yearly amount you set', 'A move to the higher tier'],
    ],
    faq: [
      ['Do all tenants have to take part?', 'No. You can start with a few stores and add others later. Offers apply only to the stores you select.'],
      ['Does Ino Loyalty include the mall app or receipt reading?', 'No. Those belong to your mobile app. Ino Loyalty keeps the members, points, tiers and offers, and your app talks to it through the API.'],
    ],
  },
  'cafes-restaurants': {
    name: 'Cafés and restaurants',
    short: 'Quick orders, quiet hours and regulars',
    title: 'Loyalty platform for cafés and restaurant chains · Ino Loyalty',
    description: 'Ino Loyalty for cafés and restaurant chains: points on every order, offers for quiet hours, set menus and a card in Apple Wallet.',
    h1: 'Loyalty for cafés and restaurant chains',
    lead: 'Regulars come several times a week and order in seconds. With Ino Loyalty, a phone number or a card in Apple Wallet is enough to add the points.',
    topics: [
      ['Quiet hours', 'Run an offer only between 2 and 5 p.m. on weekdays, and only in the branches you choose.'],
      ['Set menus', 'Sell a coffee and a dessert together at a fixed price for members. The till receives the price from Ino Loyalty.'],
      ['Regulars who stop coming', 'See members who used to come every week and have not been in for a month. Ino AI can suggest groups like this and prepare a campaign draft for them.'],
      ['Several branches, one balance', 'Points earned in one branch can be spent in another. Reports can be read branch by branch.'],
    ],
    examples: [
      ['Weekdays between 2 and 5 p.m., a coffee and a dessert', 'A fixed price for the two'],
      ['Two drinks in the same order', 'The second one at half price'],
      ['A member who has not visited for 30 days', 'A free drink voucher'],
    ],
    faq: [
      ['Can we use it as a stamp card?', 'You can set one point per drink and a voucher for ten points, which works in the same way as a stamp card and also shows you who your regulars are.'],
      ['What about delivery orders?', 'Orders from your own website or app can earn points through the API. Orders from delivery platforms can be included if the platform shares the customer with you.'],
    ],
  },
  'home-furniture': {
    name: 'Home and furniture',
    short: 'Large baskets, long gaps between purchases',
    title: 'Loyalty platform for home and furniture retailers · Ino Loyalty',
    description: 'Ino Loyalty for home and furniture retail: control how much of a large basket points can pay, reach customers after a big purchase and handle partial returns.',
    h1: 'Loyalty for home and furniture retailers',
    lead: 'People buy a sofa once in many years, but they need curtains, lamps and rugs in between. Ino Loyalty helps you reach them in the months after the big purchase.',
    topics: [
      ['After the big purchase', 'Build a segment of members who bought from the sofa category in the last 90 days and offer them rugs, cushions or lighting.'],
      ['Large baskets', 'Limit how much of a basket points can pay for, and how many points a single campaign can give to one member.'],
      ['Partial returns', 'If the customer returns two of six chairs, points and discounts are worked out again for the four they kept.'],
      ['Room sets', 'Give a set price when a bed, a mattress and a wardrobe are bought together.'],
    ],
    examples: [
      ['A member bought a sofa in the last 90 days', '20% off rugs and cushions'],
      ['A bed, a mattress and a wardrobe in the same order', 'One price for the set'],
      ['The member moves to a higher tier', 'A free delivery voucher'],
    ],
    faq: [
      ['Our customers buy once a year. Does a points program make sense?', 'It depends on your range. If you also sell textiles, lighting or kitchenware, points bring customers back for those. If not, tiers and vouchers may suit you better than points.'],
      ['When can the customer use the points from a large order?', 'You decide. Points can wait until the return period is over.'],
    ],
  },
  electronics: {
    name: 'Electronics',
    short: 'Accessories, low-margin products and trade-offs',
    title: 'Loyalty platform for electronics retailers · Ino Loyalty',
    description: 'Ino Loyalty for electronics retail: keep low-margin products outside the program, encourage accessories and measure what a campaign really changed.',
    h1: 'Loyalty for electronics retailers',
    lead: 'Margins on phones and laptops are thin, so giving points on everything gets expensive. Ino Loyalty lets you choose which products earn, and how much.',
    topics: [
      ['Low-margin products', 'Leave a product or category outside the program, or let it earn fewer points than accessories.'],
      ['Accessories after the device', 'Find members who bought a phone in the last 30 days and offer them a case or headphones.'],
      ['The cost before you publish', 'Before a campaign goes live, you see how it would have worked on recent baskets and what it may cost in a month.'],
      ['Measuring the effect', 'Keep some members out of the campaign and compare. You see how much of the sales would have happened anyway.'],
    ],
    examples: [
      ['A phone and a case in the same basket', '30% off the case'],
      ['A member bought a laptop in the last 30 days', 'Double points on accessories'],
      ['Payment with your store card', '200 extra points'],
    ],
    faq: [
      ['Can a supplier pay for part of a campaign?', 'You can limit the campaign to that brand’s products and set a budget. The campaign report shows what was given, which you can share with the supplier. The payment itself is handled outside Ino Loyalty.'],
      ['Can we stop a campaign when the budget runs out?', 'Yes. Set a budget or a usage limit. The limit is checked again as each sale is completed.'],
    ],
  },
};

const tr: Record<IndustrySlug, Industry> = {
  grocery: {
    name: 'Market ve süpermarket',
    short: 'Tartılı ürünler, haftalık kampanyalar, hızlı kasa',
    title: 'Market ve süpermarketler için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile market sadakat programı: kasada puan, kilogramla satılan ürünlerde kampanya ve bağlantı kesildiğinde de satış.',
    h1: 'Market ve süpermarketler için sadakat programı',
    lead: 'Market müşterisi haftada birkaç kez, küçük sepetlerle geliyor. Puanın kasada her seferinde doğru çıkması önemli. Ino Loyalty\'de tartılı ürünlere de puan verebilirsiniz.',
    topics: [
      ['Kilogram ve litreyle satılan ürünler', 'Manav, kasap ve kuruyemiş satışlarını kilogramla, süt ve yağı litreyle kaydedebilirsiniz. 2 kilodan fazla alanlar için kampanya kurmanız da mümkün. Müşteri 125 gram iade ettiğinde puanı da o kadar düzeltiliyor.'],
      ['Sadakat dışında kalan ürünler', 'Tütün gibi bir ürünü ya da kategorinin tamamını kataloğunuzda program dışı olarak işaretleyebilirsiniz. Bu ürünlerde puan, indirim ve puanla ödeme kapalı.'],
      ['Kasanın bağlantısı kesildiğinde', 'Satışa devam edebilirsiniz. Kasada biriken işlemler, bağlantı geldiğinde gerçek satış saatiyle Ino Loyalty\'ye aktarılıyor.'],
      ['Haftalık kampanyalar', 'Her kampanya için gün, saat ve mağaza seçebilirsiniz. Aynı haftaya denk gelen kampanyalar takvimde yan yana.'],
    ],
    examples: [
      ['Salı ve çarşamba günü meyve sebzeye 500 TL ve üzeri harcayan üye', 'Bu ürünlerde iki kat puan'],
      ['Aynı sepette üç paket makarna', 'En ucuzu bedava'],
      ['30 gündür alışveriş yapmayan üyenin geri gelmesi', 'O sepete 150 ek puan'],
    ],
    faq: [
      ['Kasa sistemimizi değiştirmemiz gerekir mi?', 'Hayır. Kasanızı API ile ya da bir tanım dosyasıyla bağlayabilirsiniz. Sisteminiz için hazır tanım yoksa API belgesinden yenisini yazdırmanız mümkün.'],
      ['Müşterinin yanında kartı yoksa ne yapıyoruz?', 'Kasiyer üyeyi cep telefonu numarasıyla bulabilir. İsteyen üye kartını Apple Wallet\'ta da taşıyabilir.'],
    ],
  },
  beauty: {
    name: 'Kozmetik ve kişisel bakım',
    short: 'Tekrar alışveriş, marka kampanyaları, doğum ayı',
    title: 'Kozmetik ve kişisel bakım mağazaları için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile kozmetik mağazaları için sadakat programı: ürünü bitmiş olabilecek müşterileri bulun, markaya göre kampanya kurun.',
    h1: 'Kozmetik ve kişisel bakım mağazaları için sadakat programı',
    lead: 'Bir nemlendirici iki üç ayda bitiyor. Ino Loyalty ile yenisini almamış müşterilerinizi görüp onlar için kampanya hazırlayabilirsiniz.',
    topics: [
      ['Yeniden alma zamanı gelen müşteriler', 'Son altı ayda cilt bakımı almış ama son 60 günde almamış üyelerden bir segment kurabilirsiniz. Segmentin listesi kendiliğinden güncelleniyor, kampanyada doğrudan seçebilirsiniz.'],
      ['Marka ve ürün özelliğine göre kampanya', 'Kampanyayı bir markaya, kategoriye ya da kataloğunuzdaki cilt tipi ve ton gibi bir özelliğe bağlayabilirsiniz.'],
      ['En iyi müşterilerinize özel haklar', 'Her kademeye ayrı haklar tanıyabilirsiniz. Cilt bakımında daha fazla puan ya da üç ayda bir hediye çeki bunlara örnek.'],
      ['Alışverişe hediye', 'Belirlediğiniz tutarı geçen sepete deneme ya da seyahat boyu ürün ekleyebilirsiniz. Kuralı yayından önce örnek bir sepette denemeniz mümkün.'],
    ],
    examples: [
      ['Aynı markadan iki farklı ürün', 'O markadan seyahat boyu ürün hediye'],
      ['Üyenin doğum ayında alışveriş yapması', 'Bütün sepette iki kat puan'],
      ['Daha önce cilt bakımı alan ama 60 gündür almayan üye', 'Bir sonraki cilt bakımı alışverişinde %15 indirim'],
    ],
    faq: [
      ['Cilt tipi gibi kendi müşteri bilgilerimizi kullanabilir miyiz?', 'Evet. Üye kaydına kendi alanlarınızı ekleyip segment ve kampanyalarda kullanabilirsiniz. Yalnızca müşterinizin paylaşmayı kabul ettiği bilgileri toplayın.'],
      ['Hem mağazada hem internette kullanabilir miyiz?', 'Evet. Üyenin iki tarafta da tek puan bakiyesi ve tek kademesi var. İnternette kazandığı puanı mağazada harcayabilir.'],
    ],
  },
  fashion: {
    name: 'Moda ve tekstil',
    short: 'Sezonlar, iadeler, mağaza ve internet bir arada',
    title: 'Moda ve tekstil markaları için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile moda perakendesi için sadakat programı: iadede yeniden hesaplanan puan, üst kademeye erken indirim, mağaza ve internette tek bakiye.',
    h1: 'Moda ve tekstil markaları için sadakat programı',
    lead: 'Modada iade çok. Müşteri aldığı üç üründen birini geri gönderdiğinde Ino Loyalty\'de puanı ve indirimi elinde kalan iki ürüne göre düzeltebilirsiniz.',
    topics: [
      ['Kısmi iade', 'İade edilen üründen kazanılan puan geri alınıyor, o ürüne harcanan puan üyenin hesabına dönüyor. Sepet artık kampanya şartını tutmuyorsa indirime ne olacağına önceden siz karar veriyorsunuz.'],
      ['Sezon kampanyaları', 'Kampanyayı kategoriye, markaya ya da sezon ve renk gibi bir katalog özelliğine göre kurabilirsiniz. Bitiş tarihi geldiğinde ayrıca kapatmanız gerekmiyor.'],
      ['Erken indirim', 'İndirimi üst kademeye herkesten birkaç gün önce açabilirsiniz. Bunun için o kademeye ayrı bir kampanya kurmanız yeterli.'],
      ['Mağaza ve internet', 'İnternetten alıp mağazada iade eden kişi iki tarafta da aynı üye. Bütün alışverişlerine tek sayfadan bakabilirsiniz.'],
    ],
    examples: [
      ['Hafta sonu, denim kategorisi, internet ve mağaza', 'Denimde iki kat puan'],
      ['Gold üyenin indirimden önceki iki gün içinde alışverişi', 'İndirimden erken yararlanma'],
      ['Yeni koleksiyondan aynı sepette üç ürün', 'En ucuz üründe %20 indirim'],
    ],
    faq: [
      ['Siparişin tamamı iade edilirse puanlar ne olur?', 'Kazanılan puan geri alınıyor, harcanan puan üyeye geri veriliyor. İsterseniz yeni kazanılan puanları iade süreniz dolana kadar bekletip harcamaya kapalı tutabilirsiniz.'],
      ['Birden fazla markamız var, tek programda toplayabilir miyiz?', 'Evet. Kampanyayı bir markayla, mağazayla ya da mağaza grubuyla sınırlayabilirsiniz. Üyenin bakiyesi yine tek.'],
    ],
  },
  'sports-clubs': {
    name: 'Spor kulüpleri',
    short: 'Taraftar mağazası, maç günü, kombine sahipleri',
    title: 'Spor kulüpleri için taraftar sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile spor kulübü sadakat programı: stat mağazası, internet mağazası ve bilet satışı tek taraftar hesabında. Maç gününe özel kampanyalar.',
    h1: 'Spor kulüpleri için taraftar sadakat programı',
    lead: 'Bir taraftar aynı ay içinde bilet, statta atkı, internetten forma alabilir. Ino Loyalty ile üçünü de tek taraftar hesabında toplayabilirsiniz.',
    topics: [
      ['Mağaza, internet ve bilet', 'Taraftar mağazalarınızı ve internet mağazanızı birer satış kanalı olarak bağlayabilirsiniz. Bilet sisteminiz de satışlarını aynı şekilde, API ya da tanım dosyasıyla gönderebilir.'],
      ['Maç günü kampanyaları', 'Kampanyayı stat mağazasıyla ve maçın çevresindeki saatlerle sınırlayabilirsiniz.'],
      ['Kombine sahipleri', 'Kombine bilgisini üye kaydında tutup bu üyelere ayrı kademe ya da kampanya verebilirsiniz. Kademeyi elle verip bitiş tarihini sezonun son günü yapabilirsiniz.'],
      ['Üyelik yılı', 'Kampanyayı kişinin ne kadar süredir üye olduğuna bağlayabilirsiniz. Örneğin on yıllık üyeye yeni üyeden farklı bir hak tanımanız mümkün.'],
    ],
    examples: [
      ['Maç günü, stat mağazası, başlama saatinden üç saat öncesinden itibaren', 'Atkı ve formada iki kat puan'],
      ['Kombine sahibinin yeni formayı ilk hafta alması', 'Ücretsiz isim baskısı'],
      ['Taraftarın davet ettiği arkadaşının ilk siparişi', 'Taraftara 500 puan, arkadaşına hoş geldin çeki'],
    ],
    faq: [
      ['Taraftar puanını kulübün kendi uygulamasında görebilir mi?', 'Evet. Bakiyeyi, kademeyi ve çekleri API ile alıp kendi uygulamanızda, kulübün tasarımıyla gösterebilirsiniz. Üye, kulüp renklerindeki kartı Apple Wallet\'a da ekleyebilir.'],
      ['Puanla bilet alınabilir mi?', 'Bilet sisteminiz API\'ye bağlanabiliyorsa evet. Puanın nerede ve alışverişin ne kadarı için kullanılacağı sizin kararınız.'],
    ],
  },
  'shopping-malls': {
    name: 'Alışveriş merkezleri',
    short: 'Bütün mağazalarda geçen tek üyelik',
    title: 'Alışveriş merkezleri için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile AVM sadakat programı: bütün mağazalarda tek üyelik, mobil uygulamadan gönderilen alışverişler ve mağazaya göre kampanya.',
    h1: 'Alışveriş merkezleri için sadakat programı',
    lead: 'Satış kiracının kasasında yapıldığı için ziyaretçilerinizin ne aldığını çoğu zaman göremiyorsunuz. Bu yüzden Ino Loyalty kurulumuna, alışveriş bilgisinin programa nasıl geleceğini sizinle konuşarak başlıyoruz.',
    topics: [
      ['Alışveriş bilgisinin gelmesi', 'AVM uygulamanız fişi okuyup alışverişi API ile Ino Loyalty\'ye gönderebilir. Satışını paylaşmak isteyen mağaza kasasını doğrudan da bağlayabilir.'],
      ['Mağazalarla ortak kampanya', 'Programda her kiracının kendi mağaza kaydı var. Kampanyayı tek mağazada ya da restoranlar, çocuk giyim gibi bir grupta geçerli yapabilirsiniz.'],
      ['Davetle girilen kademe', 'Bir üyeyi elle kademeye alıp bitiş tarihi verebilirsiniz. Kimin, hangi nedenle yaptığı kademe geçmişinde yazıyor.'],
      ['Ziyaretçiyi tanımak', 'Kimin hangi mağazalardan ne sıklıkta alışveriş yaptığına ve kimin artık gelmediğine segmentlerden bakabilirsiniz.'],
    ],
    examples: [
      ['Bir ay içinde üç farklı mağazadan alışveriş', 'Yemek katında geçerli hediye çeki'],
      ['Hafta içi öğleden önce yapılan alışveriş', 'İki kat puan'],
      ['Belirlediğiniz yıllık tutarın aşılması', 'Üst kademeye geçiş'],
    ],
    faq: [
      ['Bütün mağazaların katılması gerekir mi?', 'Hayır. Birkaç mağazayla başlayıp sonra diğerlerini ekleyebilirsiniz. Kampanyayı yalnız katılan mağazalarda geçerli yapmanız mümkün.'],
      ['AVM uygulaması ve fiş okuma Ino Loyalty\'nin içinde mi?', 'Hayır, bunlar mobil uygulamanızın işi. Üyelik, puan, kademe ve kampanya tarafı Ino Loyalty\'de, uygulamanızı da API ile bağlayabilirsiniz.'],
    ],
  },
  'cafes-restaurants': {
    name: 'Kafe ve restoran',
    short: 'Hızlı sipariş, sakin saatler, müdavimler',
    title: 'Kafe ve restoran zincirleri için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile kafe ve restoran sadakat programı: her siparişte puan, sakin saatlere özel kampanya, sabit fiyatlı menüler ve Apple Wallet kartı.',
    h1: 'Kafe ve restoran zincirleri için sadakat programı',
    lead: 'Müdavimler haftada birkaç kez geliyor ve sırada beklemek istemiyor. Ino Loyalty\'de puanın işlenmesi için telefon numarası ya da Apple Wallet\'taki kart yeterli.',
    topics: [
      ['Sakin saatler', 'Kampanyayı yalnızca hafta içi 14.00 ile 17.00 arasında ve seçtiğiniz şubelerde açabilirsiniz.'],
      ['Sabit fiyatlı menü', 'Üyelere kahve ve tatlıyı birlikte tek fiyata satabilirsiniz. Kasaya fiyat Ino Loyalty\'den geliyor, elle girmeniz gerekmiyor.'],
      ['Gelmeyi bırakan müdavimler', 'Eskiden her hafta gelen ama bir aydır uğramayan üyeleri tek listede görebilirsiniz. Onlar için bir kampanya taslağını da Ino AI\'dan isteyebilirsiniz.'],
      ['Birden fazla şube, tek bakiye', 'Müşteriniz bir şubede kazandığı puanı diğerinde harcayabilir. Raporları şube şube okumanız da mümkün.'],
    ],
    examples: [
      ['Hafta içi 14.00–17.00 arası kahve ve tatlı', 'İkisine sabit fiyat'],
      ['Aynı siparişte iki içecek', 'İkincisi yarı fiyatına'],
      ['30 gündür gelmeyen üye', 'Ücretsiz içecek çeki'],
    ],
    faq: [
      ['Damga kartı gibi kullanabilir miyiz?', 'Evet. İçecek başına bir puan verip on puana bir içecek çeki tanımlayabilirsiniz. Müşteri için damga kartından farkı yok, siz de müdavimlerinizin kim olduğunu öğreniyorsunuz.'],
      ['Paket siparişlerde puan verebilir miyiz?', 'Kendi siteniz ya da uygulamanızdan gelen siparişlerde API ile verebilirsiniz. Yemek platformlarının siparişleri, platform müşteri bilgisini sizinle paylaşıyorsa dahil edilebilir.'],
    ],
  },
  'home-furniture': {
    name: 'Ev ve mobilya',
    short: 'Büyük sepetler, seyrek alışveriş',
    title: 'Ev ve mobilya mağazaları için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile ev ve mobilya sadakat programı: puanın sepetin ne kadarını ödeyeceğini belirleyin, kısmi iadede puanı doğru hesaplayın.',
    h1: 'Ev ve mobilya mağazaları için sadakat programı',
    lead: 'Koltuk alan bir müşteri yıllarca yenisini almıyor ama arada perde, lamba ve halıya bakıyor. Ino Loyalty ile büyük alışverişten sonraki aylarda bu müşterilere ulaşabilirsiniz.',
    topics: [
      ['Büyük alışverişten sonrası', 'Son 90 günde koltuk alan üyelerden bir segment kurup onlara halı, kırlent ya da aydınlatma önerebilirsiniz.'],
      ['Yüksek tutarlı sepetler', 'Puanla sepetin en fazla ne kadarının ödenebileceğine ve bir kampanyanın bir üyeye en çok kaç puan vereceğine sınır koyabilirsiniz.'],
      ['Kısmi iade', 'Müşteri altı sandalyeden ikisini iade ettiğinde puan ve indirim kalan dört sandalyeye göre yeniden hesaplanıyor.'],
      ['Oda takımları', 'Yatak, baza ve dolap birlikte alındığında takım fiyatı uygulayabilirsiniz.'],
    ],
    examples: [
      ['Son 90 günde koltuk alan üye', 'Halı ve kırlentte %20 indirim'],
      ['Aynı siparişte yatak, baza ve dolap', 'Takıma tek fiyat'],
      ['Üyenin üst kademeye geçmesi', 'Ücretsiz teslimat çeki'],
    ],
    faq: [
      ['Müşterimiz yılda bir kez geliyor, puan programı anlamlı mı?', 'Ürün gamınıza bağlı. Tekstil, aydınlatma ya da mutfak ürünü de satıyorsanız puan, müşterinin bunlar için geri gelmesine yardımcı olabilir. Satmıyorsanız kademe ve hediye çeki size daha uygun olabilir.'],
      ['Müşteri büyük siparişten kazandığı puanı ne zaman kullanabilir?', 'Buna siz karar veriyorsunuz. İsterseniz puanları iade süresi dolana kadar bekletebilirsiniz.'],
    ],
  },
  electronics: {
    name: 'Elektronik',
    short: 'Aksesuar satışı, düşük kârlı ürünler, bütçe',
    title: 'Elektronik mağazaları için sadakat programı · Ino Loyalty',
    description: 'Ino Loyalty ile elektronik perakendesi için sadakat programı: düşük kârlı ürünleri program dışında tutun, aksesuar satışını artırın.',
    h1: 'Elektronik mağazaları için sadakat programı',
    lead: 'Telefon ve bilgisayarda kâr düşük olduğu için her ürüne aynı puanı vermek pahalıya gelir. Ino Loyalty\'de hangi ürünün ne kadar puan kazandıracağını siz seçiyorsunuz.',
    topics: [
      ['Düşük kârlı ürünler', 'Bir ürünü ya da kategoriyi program dışında bırakabilir ya da ona aksesuardan daha az puan verebilirsiniz.'],
      ['Cihazdan sonra aksesuar', 'Son 30 günde telefon alan üyelerinize kılıf ya da kulaklık önerebilirsiniz.'],
      ['Yayından önce maliyet', 'Kampanya başlamadan önce son sepetlerdeki sonucuna ve bir aylık yaklaşık maliyetine bakabilirsiniz.'],
      ['Kampanyanın etkisi', 'Üyelerin bir bölümünü kampanya dışında bırakıp iki grubu karşılaştırabilirsiniz. Böylece satışların ne kadarının kampanya olmadan da gerçekleşeceğini görüyorsunuz.'],
    ],
    examples: [
      ['Aynı sepette telefon ve kılıf', 'Kılıfta %30 indirim'],
      ['Son 30 günde bilgisayar alan üye', 'Aksesuarda iki kat puan'],
      ['Mağaza kartınızla ödeme', '200 ek puan'],
    ],
    faq: [
      ['Kampanyanın bir bölümünü tedarikçi karşılayabilir mi?', 'Evet, kampanyayı o markanın ürünleriyle sınırlayıp bir bütçe verebilirsiniz. Kampanya raporundaki toplam faydayı tedarikçinizle paylaşmanız yeterli. Aranızdaki ödeme Ino Loyalty dışında.'],
      ['Bütçe bitince kampanyayı durdurabilir miyiz?', 'Evet. Bütçe ya da kullanım sınırı koymanız yeterli. Sınır her satışın sonunda yeniden kontrol ediliyor.'],
    ],
  },
};

export const industries: Record<Lang, Record<IndustrySlug, Industry>> = {en, tr};
