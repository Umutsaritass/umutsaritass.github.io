const topics = {
  "detect": [
    "Detection engineering",
    "Tespit mühendisliği"
  ],
  "network": [
    "Network security",
    "Ağ güvenliği"
  ]
};
const notes = [
  {
    "id": "k-means",
    "topic": "detect",
    "tags": [
      "K-means",
      "Splunk",
      "MLTK",
      "CI/CD",
      "SOAR",
      "SIEM"
    ],
    "art": "clusters",
    "ink": "#53e4c0",
    "tr": [
      "SOC’de K-Means ile Anomali Tespiti",
      "Gece çalışan bir hesabın trafiği ne zaman dikkatimi çeker? Splunk MLTK ile VPN oturumlarını, log akışını ve CI/CD hareketlerini incelerken hangi verileri birlikte değerlendirdiğimi anlatıyorum.",
      [
        "Gece vardiyasında sıradan bir bağlantı",
        "Diyelim ki gece nöbetindeki bir mühendis VPN’e bağlandı. Bir süre sonra bağlantısı koptu, mobil ağa geçti ve tekrar giriş yaptı. Mesai dışı erişimi ve kaynak IP değişikliğini izleyen iki ayrı kural, aynı kopma yüzünden analistin önüne iki alarm düşürebilir.",
        "Ben böyle bir kaydı açtığımda önce oturumun devamına bakarım. Kullanıcı aynı cihazla işine kaldığı yerden devam etmişse IP değişikliğini açıklamak kolaylaşır. Aynı sırada daha önce kullanmadığı servislere erişmeye ve dışarıya alışılmadık miktarda veri göndermeye başlamışsa o oturumda biraz daha vakit geçiririm.",
        "K-Means’i burada yararlı buluyorum. Her olaya önceden güvenli ya da şüpheli etiketi vermeden, benzer saatlerde benzer işler yapan hesapların nasıl gruplandığını görebiliyorum. Bu gruplardan uzak kalan saatler, incelemeye nereden başlayacağımı seçmeme yardımcı oluyor."
      ],
      [
        "Splunk MLTK ile modeli kurmak",
        "Önce neyi karşılaştıracağıma karar veririm. Bir dağıtım hesabıyla bir destek çalışanını aynı modele koyarsam, kümeler büyük ihtimalle aralarındaki iş farkını gösterecek. Bu yüzden benzer görevleri olan hesapları seçip her kullanıcı için saatlik bir özet çıkarırım.",
        "**Eğitim için** başlangıçta son 30 tam günü kullanırım. Splunk Machine Learning Toolkit (MLTK) içinde `fit StandardScaler` ile alanları ortak bir ölçeğe getiririm. Böylece bayt cinsinden trafik hacmi, IP sayısı gibi daha küçük değerlerin mesafe hesabındaki etkisini bastırmaz. Ardından `fit KMeans` ile ölçeklenmiş alanları kümelerim.",
        "Örnek aramalarda `k=3` kullandım. Gece nöbetleri ayrı bir kümede toplanabilir, gündüz trafiği de iş yüküne göre ayrılabilir. Hangi grubun neyi temsil ettiğini görmek için her kümeden birkaç oturum açarım. Küme numaraları yeniden eğitimde değişebilir.",
        "**Canlı değerlendirmede** son tamamlanan saati alıp `apply` ile önce kayıtlı ölçeği, ardından modeli uygularım. Modelin verdiği `cluster` alanıyla ilgili kümenin merkezini bulurum. Ölçeklenmiş değerlerin merkeze uzaklığını SPL’de hesaplar, o kümenin eğitim dönemindeki uzaklıklarıyla karşılaştırırım.",
        "Geceleri az hesap aktifse son saatte bir kümeye tek bir kullanıcı düşebilir. Bu yüzden kümenin büyüklüğünü ve uzaklık eşiğini eğitim döneminden alırım. Nadir bir gruba denk geldiğimde de o grubun geçmişte kimlerden oluştuğuna bakarım.",
        "Aşağıdaki SPL örneklerinde indeks ve alan adları temsili. Her senaryo için ayrı bir KV Store lookup tanımı olduğunu varsaydım. Eğitim araması aynı adlı model ve referans değerlerini günceller. Kendi ortamında denemeden önce adları, alan eşlemelerini ve yazma izinlerini kontrol et."
      ],
      [
        "VPN oturumlarında mesai dışı erişim",
        "VPN kayıtlarında gelen ve giden trafiği ayrı tutarım. Kullanıcı başına kaç başarılı bağlantı kaydı olduğunu, kaç farklı IP görüldüğünü ve bağlantıların geceye denk gelip gelmediğini de aynı özete eklerim.",
        "Burada kolayca gözden kaçan bir ayrıntı var. Bazı kaynaklar oturum açık kaldığı sürece o ana kadarki toplam bayt sayısını tekrar yazar. Bunları doğrudan toplarsam uzun süren normal bir oturum, büyük bir veri aktarımı gibi görünebilir. Önce aynı oturumun ardışık kayıtlarını açıp sayacın nasıl ilerlediğini kontrol ederim.",
        "@vpnFit",
        "@vpnApply",
        "Sorgudaki gece aralığı örnek bir saat dilimi kuralı. Gerçek vardiyayı kullanıcının yerel saati, nöbet listesi ve geçici çalışma onaylarıyla doğrularım. Nöbet kaydı bağlantının saatini açıklayabilir. O oturumdan yapılan aktarımın gerekçesini ise erişilen servis ve oturum kayıtlarında ararım."
      ],
      [
        "Log akışı yavaşladığında",
        "Bir kaynaktan gelen olay sayısı azaldığında ilk baktığım şey kaç cihazın hâlâ kayıt gönderdiği. Aynı cihazlar daha az olay üretiyorsa iş yükü düşmüş olabilir. Bir grup cihaz aynı anda kaybolduysa ortak bir toplayıcı kullanıp kullanmadıklarına bakarım.",
        "Gecikmeyi ölçmek için her kayıtta `_indextime` ile `_time` arasındaki farkı alırım. Kuyrukta bekleyen eski olaylar topluca gelmeye başladığında panel yeniden hareketlenir. Gelen kayıtların zamanı hâlâ gerideyse o kaynağa bağlı alarmlar güncel olayları kaçırıyor olabilir.",
        "@logFit",
        "@logApply",
        "Örnek arama tek bir log türünü izliyor. Tamamen sessiz geçen saati ayrıca işaretliyorum. Birden fazla cihazın yazdığı bir akışta ise kayıt göndermeyi bırakan cihaz, gruplama sonucundan kaybolabilir. Bu durumda kayıt göndermesi beklenen cihazları envanterden alıp son görülme zamanlarıyla karşılaştırırım. Planlı bakım bilgisini de aynı yerde kontrol ederim."
      ],
      [
        "Kaynak kod, CI/CD ve API trafiği",
        "Bir servis hesabının API çağrıları aniden arttı diyelim. Aynı depoya, aynı işlem için peş peşe istek gidiyorsa yanıt kodlarını ve tekrar aralıklarını açarım. Başarısız bir webhook’un aynı işi sürekli yeniden denemesi, bu artışı tek başına açıklayabilir.",
        "Hesap daha önce erişmediği depolara da gitmişse inceleme yön değiştirir. Bu kez hangi pipeline’ın çalıştığını, işlemi kimin başlattığını ve kullanılan erişim anahtarının hangi izinlere sahip olduğunu kontrol ederim.",
        "@cicdFit",
        "@cicdApply",
        "Bu aramalarda API çağrılarını ve pipeline çalıştırmalarını ayrı sayıyorum. Tek bir çalıştırma için her adımda yeni log üretiliyorsa benzersiz çalıştırma kimliklerini saymak gerekir. Aksi halde pipeline’a bir test adımı eklemek bile modelin gördüğü iş yükünü değiştirir."
      ],
      [
        "Beklenmeyen süreçleri araştırmak",
        "Bir uygulamanın çalışması olağan olabilir. Onu başlatan üst süreç değiştiğinde aynı uygulama ilgimi çekebilir. Önce benzer görevdeki cihazlarda bu ikilinin geçmişte kaç farklı gün görüldüğünü kontrol ederim. Tek bir dağıtım sırasında yüzlerce kez başlayan bir süreç, olay sayısına bakınca çok yaygın görünebilir.",
        "Yeni bir eşleşme bulursam dağıtım geçmişini, dosya yolunu ve imzayı kontrol ederim. Bir ağ bağlantısını sürece bağlamak için de mümkünse süreç örneğinin kimliğini kullanırım. Aynı cihazda aynı dakikada gerçekleşen iki olayın birbiriyle ilişkisi hâlâ doğrulanmayı bekler.",
        "DNS tarafında az sayıda ama düzenli tekrarlanan sorguları fark etmek için kaç dakikada etkinlik görüldüğüne bakarım. Kimlik kayıtlarında yeni cihaz ve uygulamaları, bulutta ise servis hesabının eriştiği bölgeleri ve veri çıkışını izlerim. Her kaynak için karşılaştırma grubunu yeniden seçerim."
      ],
      [
        "Yapay zekâyı playbook’a nerede eklerim?",
        "Gece VPN bağlantısı örneğine dönelim. SOAR playbook’u önce oturumu, cihazı ve vardiya bilgisini bir araya getirsin. Yapay zekâdan analiste kısa bir devir notu hazırlamasını isterim. Özellikle hangi gözlemin açıklanabildiğini ve hangi sorunun açık kaldığını yazmasını beklerim.",
        "Örneğin, “Bağlantı nöbet saatine denk geliyor. Ağ değişiminden sonra aynı cihazla oturum yeniden kurulmuş. Dışarı giden trafiğin hangi işe ait olduğu henüz doğrulanamadı.” Bu notu alan analist doğrudan aktarım kayıtlarına geçebilir.",
        "Log sağlığı akışında geciken kaynaktan beslenen kuralları, CI/CD incelemesinde aynı isteğin tekrarlarını, süreç incelemesinde ise yeni üst süreç ilişkilerini özetletirim. Vakaları birleştirirken ortak oturum veya cihaz kimliğini kayda eklerim. Bir bağlantı yalnızca zaman yakınlığına dayanıyorsa bunu açıkça belirtirim.",
        "Ham erişim anahtarlarını ve gereksiz kişisel verileri modele göndermem. Özetin dayandığı kayıtlara analist ulaşabilmeli. Hesap kısıtlama, cihaz izolasyonu ve vaka kapatma kararlarını insan onayına bırakırım."
      ],
      [
        "Alarmı açmadan önce",
        "İlk aşamada sonuçları bir panelde izlerim. İncelemeye düşen oturumların yanında eşiğin hemen altında kalanları da açarım. Her gece aynı nöbet ekibi görünüyorsa önce hesapları nasıl grupladığıma dönerim.",
        "Vardiya düzeni veya dağıtım sıklığı değiştiğinde küme dağılımı da zamanla kayabilir. Böyle bir durumda yeni modeli eski sürümle aynı dönem üzerinde karşılaştırırım. Örnek sorgulardaki eşiklerin işe yarayıp yaramadığını, eğitimde kullanmadığım bir dönemde analistin önüne gelen kayıtlara bakarak değerlendiririm.",
        "Başlangıçtaki VPN örneğinde benim için en faydalı sonuç, analistin iki ayrı alarmı baştan sona incelemek yerine bağlantının neden değiştiğini görüp doğrudan açıklanamayan aktarıma bakabilmesi."
      ]
    ],
    "en": [
      "K-Means Anomaly Detection in the SOC",
      "When would an overnight connection catch my attention? A look at the signals I use together in Splunk MLTK when reviewing VPN sessions, log feeds and CI/CD activity.",
      [
        "An ordinary connection on the night shift",
        "Suppose an engineer on call connects to the VPN, loses connectivity and reconnects over a mobile network. A rule for after-hours access and another for a new source IP could give an analyst two alerts for a single dropped connection.",
        "I would start with what happened next. The IP change makes sense if the engineer picked up where they left off on the same device. If they also started accessing unfamiliar services and sending an unusual amount of data out, I would spend more time on the session.",
        "This is where I find K-Means useful. I can see how accounts with similar responsibilities and working hours group together without labeling each event in advance. Hours that fall far from those groups give me a place to start."
      ],
      [
        "Building a model in Splunk MLTK",
        "I first decide which accounts make sense to compare. Mixing deployment accounts with support staff could produce clusters that mostly reflect job descriptions. I start with accounts that perform similar tasks and summarize activity by user and hour.",
        "**For training** I start with the last 30 complete days. In Splunk Machine Learning Toolkit (MLTK), I use `fit StandardScaler` to bring the features onto comparable scales. That keeps traffic measured in bytes from overwhelming smaller values like IP counts. I then run `fit KMeans` on the scaled fields.",
        "I use `k=3` as a starting point in these searches. Overnight work might form one group, with daytime activity splitting by workload. I inspect a few sessions from each cluster to understand what it represents. Cluster IDs can change when I retrain.",
        "**For live scoring** I take the last complete hour and run `apply` on the saved scaler, then on the model. I use the resulting `cluster` field to retrieve the corresponding center. I calculate the distance to that center in SPL and compare it with the distribution of training distances for the group.",
        "On a quiet night a cluster might contain just one active account in the last hour. That is why I take the reference size and distance cutoff from the training period. When a group is small, I look at who has historically belonged to it.",
        "The SPL examples use illustrative index and field names. They assume a separate KV Store lookup definition for each scenario. Training updates the named models and reference values. Check the names, field mappings and write permissions before adapting the searches."
      ],
      [
        "After-hours VPN access",
        "I keep inbound and outbound traffic separate. I also count successful connection records and distinct source addresses per user, then check whether the connections occurred at night.",
        "One detail is easy to miss. Some sources repeatedly report the total bytes transferred since the session began. Summing those values can make a long, ordinary session look like a large transfer. I check successive records from the same session to see how the counters behave.",
        "@vpnFit",
        "@vpnApply",
        "The overnight window here is illustrative. I verify the shift against local time, the on-call roster and any temporary approvals. Being on duty might explain the connection time. To understand the transfer, I still need the destination service and session records."
      ],
      [
        "When a log feed slows down",
        "When volume drops, I first check how many devices are still reporting. If the same devices are producing fewer events, the workload may have changed. If several disappeared at once, I check whether they share a collector.",
        "I measure delay by subtracting `_time` from `_indextime` for each event. When a backlog clears, the dashboard can look busy again even though the newest events are still old. Alerts that rely on this source may be missing current activity.",
        "@logFit",
        "@logApply",
        "The example monitors a single log type and flags an entirely silent hour separately. On a shared feed a device that stops reporting can disappear from the grouped results. I compare the inventory of expected devices with their last observed times and check maintenance windows."
      ],
      [
        "Source code, CI/CD and API traffic",
        "Suppose a service account suddenly makes far more API calls. If it keeps requesting the same operation on one repository, I check response codes and retry intervals. A webhook retrying a failed task could explain the increase.",
        "If the account also touched repositories it had never accessed, I take a different path. I check which pipeline ran, who started it and what permissions its access token had.",
        "@cicdFit",
        "@cicdApply",
        "I count API calls and pipeline runs separately. When every step of a job generates an event, I count distinct run IDs. Otherwise adding a single test step can change the workload the model sees."
      ],
      [
        "Investigating unusual processes",
        "A familiar program can catch my eye when a different parent starts it. I check how many distinct days that pair appeared on devices with the same role. A program launched repeatedly during one rollout can look common if I only count events.",
        "For a new pair I check deployment history, file path and signature. I use a process instance ID when possible to connect the process to a network flow. Events on the same device in the same minute still need a verifiable link.",
        "For DNS I look at how many minutes contain activity to spot persistent low-volume requests. For identity events I check new devices and applications. In the cloud I look at regions accessed by a service account and its outbound traffic. I choose a peer group for each source."
      ],
      [
        "Where AI fits in the playbook",
        "Back to the VPN connection. I would have the SOAR playbook collect session, device and roster evidence first. I would then ask the AI for a short handoff stating which observations the evidence explains and which question remains open.",
        "For example, “The connection falls within the on-call shift. The session resumed on the same device after the network changed. The business purpose of the outbound transfer remains unverified.” The next analyst can go straight to the transfer records.",
        "For feed health I ask for the rules that depend on the delayed source. In CI/CD I want repeated requests grouped together. For process review I want new parent relationships highlighted. When correlating cases I attach shared session or device IDs and flag links based only on timing.",
        "I keep raw access tokens and unnecessary personal data out of the model input. Analysts need access to the records behind a summary. Account restrictions, host isolation and case closure require human approval in this workflow."
      ],
      [
        "Before turning on alerts",
        "I start with a dashboard. Alongside the sessions flagged for review, I open a few just below the cutoff. If the same on-call team keeps appearing every night, I revisit how I grouped the accounts.",
        "Changes in shifts and release schedules can cause cluster distributions to drift. I compare a new model with its predecessor over the same period. To assess the thresholds in these searches I look at the cases an analyst would see on data held out of training.",
        "For the VPN example, a useful outcome is that the analyst can see why the network changed and focus on the unexplained transfer without having to work through both alerts from scratch."
      ]
    ]
  },
  {
    "id": "arp-mitm",
    "topic": "network",
    "tags": [
      "ARP",
      "MITM",
      "SOC",
      "SIEM"
    ],
    "art": "arp",
    "ink": "#91b6ff",
    "tr": [
      "Her ARP Çakışması MITM Değildir:SOC Bakışından ,Yapay ARP (Noise) Davranışlarını Ayırt Etmek",
      "Bu yazıda, MITM gibi görünen ancak aslında yapay olarak oluşturulmuş ARP davranışlarının SOC ortamında nasıl tespit edilebileceğini ve gerçek saldırılardan nasıl ayırt edilebileceğini ele alıyorum.",
      [
        "ARP ve MITM’e Kısa Bir Bakış",
        "ARP (Address Resolution Protocol), yerel ağda bir IP adresinin hangi MAC adresine karşılık geldiğini belirlemek için kullanılır. Normal şartlarda bu ilişki stabildir ve nadiren değişir.",
        "ARP spoofing saldırılarında ise saldırgan, ağdaki cihazlara yanlış ARP yanıtları göndererek trafiği kendi üzerine çekmeye çalışır. Bu durum genellikle MITM saldırılarının temelini oluşturur ve ağ trafiği saldırgan üzerinden geçer.Saldırgan, iletişimi izleyebilir, bilgileri çalabilir, değiştirebilir veya hatta sahte bilgiler ekleyebilir.",
        "Ancak günümüzde birçok modem, router ve gateway cihazı bu tür saldırılara karşı ek önlemler barındırmaktadır. Statik ARP tabloları, ARP inspection, gateway MAC adresinin sabitlenmesi gibi mekanizmalar, klasik ARP spoofing girişimlerini doğrudan engelleyebilir veya etkisini azaltabilir.",
        "Ancak her ARP anomalisi, aktif bir MITM anlamına gelmez.",
        "Bunun en doğru raporunu çıkartmak için kendi lab ortamımda icra edeceğim.Modem ile kullanıcı arasına girerek , kullanıcının ağ içerisinde ki dolaşımını inceleyeceğiz.İlk olarak bu saldırıyı düzenlemek için Virtualbox içerisinde Kali linux ve Windows makinasını açıyorum.",
        "Bettercap, gelişmiş atakları simüle edebileceğimiz bir ortamdır. Oldukça da başarılıdır. Ettercap aracına göre oldukça gelişmiş bir araçtır. Man in the middle, Arp Poisoning veya mobil cihazlara yönelik saldırılarda bu ortamda simüle edilebilmektedir.",
        "@arpHosts",
        [
          "ARP Spoofing, ARP Zehirlenmesi olarak da bilinir. Bu saldırı türünde, kötü niyetli kişiler ağ içinde bulunan cihazların IP ve MAC adresi eşleştirmelerine müdahale eder, bu sayede ağ cihazları ile bilgisayarlar arasına girerler.",
          "Ama öncesinde windows makinemde arp tablosunu bir inceleyelim. Saldırı sonrası tekrar bakacağız."
        ],
        "@arpBefore",
        "Şimdi arp spoofing saldırısı ile mac adreslerinde ki değişikliği ve ağı dinleyebilecek konuma gelip gelmediğimize bakalım.",
        "@arpAfter",
        [
          "Saldırımız başlatıldı.",
          "Saldırıdan sonra kurban makinamızın arp tablosunu tekrardan inceleyelim. arp-a",
          "Görüldüğü gibi 192.168.1.1 ip adresine sahip modemimizin mac adresi ile 192.168.153.108 ip numaralı kali makinamızın mac adresleri aynı olmuş durumda.Artık windows makinamız internete çıkacağı zaman ilk kali makinamızın ağından ,daha sonra da yönlendiriceye uğrayacaktır.Man-ın-the-middle saldırımız başarılı bir şekilde gerçekleşmiştir."
        ],
        "Bu aşamada saldırıya uğrayan makinamızın ağ hareketlerini inceleyebiliriz.",
        "@arpDns",
        "Görüldüğü üzere windows makinamızı izleyebiliyoruz.",
        "Bu davranışı daha net analiz edebilmek için, kontrollü bir lab ortamında klasik bir ARP spoofing (MITM) saldırısını simüle ettim. VirtualBox üzerinde Kali Linux (saldırgan) ve Windows (kurban) makineleri kullanılarak, modem ile kullanıcı arasına girilen bir senaryo oluşturuldu.",
        "Saldırı sırasında ARP tablolarında beklenen şekilde gateway MAC adresinin saldırgan makineye yönlendiği gözlemlendi ve trafik başarıyla saldırgan üzerinden akmaya başladı. Bu durum, gerçek bir MITM senaryosunda SOC tarafında görülmesi beklenen klasik davranışları net şekilde ortaya koymaktadır.",
        "Ancak sahada karşılaşılan bazı olaylarda, ARP çakışması alarmları tetiklenmesine rağmen yukarıdaki davranışların hiçbiri gözlemlenmez. ARP tabloları kısa süreli değişse bile trafik yönlendirme gerçekleşmez, oturumlar etkilenmez ve ağ performansında bozulma görülmez.",
        "Bu noktada olayın gerçek bir MITM mi yoksa yapay olarak oluşturulmuş bir ARP anomalisi mi olduğu sorgulanmalıdır."
      ],
      [
        "SOC Perspektifinden Analiz Yaklaşımı",
        "Bu noktada alarmı doğrudan “MITM saldırısı” olarak etiketlemek yerine, davranış bazlı bir analiz yaklaşımı benimsenmelidir. ARP çakışmasının tek başına bir sonuç değil, yalnızca bir belirti olduğu unutulmamalıdır.",
        "SOC ortamında şu soruların yanıtı aranmalıdır:",
        [
          "Ağ trafiği gerçekten bir cihaz üzerinden yönlendiriliyor mu?",
          "TCP oturumlarında reset, timeout veya beklenmeyen kopmalar var mı?",
          "Gateway MAC adresi kalıcı olarak mı değişiyor, yoksa kısa süreli mi?",
          "ARP reply paketleri, request olmadan mı gönderiliyor?",
          "Ağda latency artışı veya paket kaybı gözlemleniyor mu?"
        ],
        "Bu soruların büyük çoğunluğu olumsuz ise, olay klasik bir MITM saldırısından ziyade yapay olarak oluşturulmuş bir ARP anomalisi olarak değerlendirilmelidir."
      ],
      [
        "Yapay ARP Anomalilerinin Olası Nedenleri",
        "Bu tür davranışlar her zaman doğrudan kötü niyetli olmak zorunda değildir. Sahada karşılaşılan bazı olası senaryolar şunlardır:",
        [
          "Ağda çalışan güvenlik yazılımlarının agresif ARP kontrol mekanizmaları",
          "Yanlış yapılandırılmış ağ cihazları veya sanal ortamlar",
          "Kısa süreli IP çakışmaları",
          "Saldırganın bilinçli olarak gürültü üretme (noise generation) çabası"
        ],
        "Bu nedenle, bağlamdan kopuk bir şekilde verilen “MITM” kararı hem yanlış pozitiflere hem de gereksiz eskalasyonlara yol açabilir."
      ],
      [
        "Noise Generation Amaçlı Yapay ARP Senaryosu",
        "Bazı olaylarda saldırganın amacı doğrudan trafiği ele geçirmek değil, SOC ekiplerinin dikkatini yanlış bir noktaya çekmektir. Bu tür durumlarda noise generation (gürültü üretme) yaklaşımı devreye girer.",
        "Bu senaryoda saldırgan, yerel ağda aktif bir MITM gerçekleştirmeden, yalnızca ARP davranışlarını manipüle ederek ortamda MITM varmış izlenimi oluşturur."
      ],
      [
        "Senaryo Akışı",
        [
          "Saldırgan, ağ içerisinde kısa aralıklarla gratuitous ARP paketleri gönderir.",
          "Aynı IP adresi için farklı MAC adresleri görülmeye başlanır.",
          "SIEM tarafında “ARP conflict” veya “possible ARP spoofing” alarmları tetiklenir.",
          "Trafik saldırgan üzerinden yönlendirilmez",
          "TCP oturumlarında kopma veya reset görülmez",
          "Gateway trafiği normal akışında devam eder"
        ],
        "Bu durum dışarıdan bakıldığında iki cihazın aynı IP için “kavga ettiği” izlenimini yaratır."
      ]
    ],
    "en": [
      "An ARP Conflict Doesn’t Always Mean MITM",
      "How can a SOC distinguish artificial ARP activity that resembles a man-in-the-middle attack from real traffic interception?",
      [
        "A brief look at ARP and MITM",
        "The Address Resolution Protocol (ARP) maps an IP address on the local network to a MAC address. Under normal conditions this association is usually stable.",
        "In ARP spoofing, an attacker tries to redirect traffic by providing incorrect address mappings. If the traffic passes through an intermediary, the attacker may be able to observe, steal or modify information and even introduce false data.",
        "Network equipment can offer additional safeguards. Static ARP entries, ARP inspection and pinning the gateway MAC address can help prevent spoofing attempts or limit their impact.",
        ">An ARP anomaly alone doesn’t establish that an active MITM attack is taking place."
      ],
      [
        "How the ARP table changed in the lab",
        "To examine this behavior, I simulated a classic ARP spoofing incident in a controlled VirtualBox lab with Kali Linux and Windows virtual machines. The scenario involved an intermediary between the user and the gateway.",
        "I began by comparing the IP and MAC addresses in the lab. The Bettercap device list shows the gateway at 192.168.1.1, the Windows machine at 192.168.1.107 and the Kali Linux machine at 192.168.1.108.",
        "@arpHosts",
        "Before the test, the Windows ARP cache listed `e4-c3-2a-7f-f5-57` for the default gateway at 192.168.1.1 and `08-00-27-53-0c-ba` for 192.168.1.108.",
        "@arpBefore",
        "I checked the Windows ARP cache again during the test. The two entries highlighted in red now show the same MAC address for the gateway and the Kali Linux machine.",
        "@arpAfter",
        "Was traffic from the Windows machine actually passing through the other host? In the next screenshot, DNS responses destined for the Windows machine at 192.168.1.107 are visible on the other machine in the lab.",
        "@arpDns",
        "During the simulation the gateway entry pointed to the intermediary’s MAC address and traffic passed through that machine. This gave me a reference for what a SOC might see in a confirmed MITM incident.",
        "In other cases, ARP conflict alerts can fire without those symptoms. Entries can change briefly while the traffic path, sessions and network performance appear unaffected.",
        "That leaves the question of whether an intermediary is actually carrying traffic or whether the alert reflects artificial ARP activity."
      ],
      [
        "Investigating from the SOC",
        "I treat an ARP conflict as a symptom and check the behavior behind the alert before classifying the incident as MITM.",
        "These are the questions I would ask during triage.",
        [
          "Is another device actually forwarding the traffic?",
          "Are there TCP resets, timeouts or unexpected disconnects?",
          "Does the gateway MAC address stay changed or revert quickly?",
          "Are ARP replies arriving without corresponding requests?",
          "Is there more latency or packet loss?"
        ],
        "If most of these observations are absent, I consider artificial ARP activity as a possible explanation.",
        "One important detail is that sessions can stay up while traffic takes a different path. If I lack evidence about that path, a stable connection alone is insufficient reason to close the alert."
      ],
      [
        "Possible causes of artificial ARP anomalies",
        "There are several possible explanations, including benign ones.",
        [
          "Aggressive ARP checks by security software",
          "Misconfigured network equipment or virtual environments",
          "Transient IP address conflicts",
          "Deliberate noise intended to distract analysts"
        ],
        "Calling an incident MITM without that context can lead to false positives and unnecessary escalation."
      ],
      [
        "Deliberate ARP noise",
        "Sometimes the aim is to divert the SOC’s attention. Artificial network noise can make an incident look more serious than the available evidence supports.",
        "In this scenario the network shows signs associated with MITM while the actual traffic path remains unchanged."
      ],
      [
        "What the SOC sees",
        [
          "Gratuitous ARP packets appear at short intervals.",
          "Different MAC addresses appear for the same IP.",
          "The SIEM flags an ARP conflict or possible ARP spoofing.",
          "Traffic does not pass through the suspected intermediary.",
          "TCP sessions stay up without resets.",
          "Gateway traffic follows its usual path."
        ],
        "From the outside, it looks as though two devices are competing for the same IP address."
      ]
    ],
    "subtitle": [
      "Distinguishing artificial ARP noise from a SOC perspective",
      ""
    ]
  },
  {
    "id": "artex",
    "topic": "detect",
    "tags": [
      "ARTEX",
      "Agentic SOC",
      "Blue Team",
      "CVE",
      "Splunk"
    ],
    "art": "clock",
    "ink": "#ffbe7b",
    "tr": [
      "ARTEX ve SOC’un ilk beş dakikası",
      "Gece 02:05’te çalışan arama hiçbir sonuç döndürmemiş. Sabah aynı sorguyu aynı zaman aralığında tekrar çalıştırdığınızda iki kayıt da karşınızda. Peki gece alarm neden düşmedi?",
      [
        "Beş dakika nereden nereye?",
        "[[five|Microsoft’un 5 Kasım’da yayımladığı incelemede]] bir AI ajanının GitHub’da aramaya başlamasıyla Azure Key Vault’tan veri çıkarması arasında sadece **beş dakika** var. Rapor ARTEX’in de kullanıldığı saldırıları ele alıyor. Bu örneği aktarırken ise aracın adını vermeden bir AI ajanından söz ediyor.",
        "Beş dakikada bir çalışan bir korelasyon kuralı düşünün. Bu vakanın tamamı iki aramanın arasına sığabiliyor. Üstelik GitHub’daki o ilk arama, hedef kurumun loglarında hiç görünmeyebilir. Olayın başlangıcını sonradan rapordan öğrenmekle o an ekranda görebilmek arasında ciddi bir fark var.",
        "ARTEX, birden fazla yapay zekâ ajanının birlikte çalıştığı bir sızma testi platformu. Operatör bir hedef tanımlıyor. Ajanlar işleri paylaşıyor, gelen yanıtlara göre bir sonraki adıma karar veriyor. [[google|Google Threat Intelligence Group]] ve [[cert|CERT-EU]], bu çalışma biçiminin gerçek saldırılara nasıl yansıdığını kendi gözlemleriyle anlatıyor.",
        "[[crowd|CrowdStrike’ın VAPOR PANDA raporunda]] geçen 11 dakika da sıkça konuşuldu. En hızlı ilerleyen görevlerde, görev oluşturulduktan sonra ARTEX ajanlarının ilk yüksek veya kritik bulguyu raporlaması 11 dakika ile 2,5 saat arasında sürmüş.",
        "Aynı raporda bir 11 dakika daha var. Bir kurumda 135 hesaptan 129’u bu süre içinde kilitlenmiş. İlkinde ajanın bir bulguya ulaşması ölçülüyor. İkincisinde ise çalışanlar artık hesaplarına giremiyor. Vardiyadaki analist için ikincisinin anlamı çok daha somut."
      ],
      [
        "Black October derken kasım geldi",
        "Ekimde PHP2Shell gündemdeyken, yazılım geliştirme platformlarından da peş peşe olay bildirimleri geldi. [[wiz|Wiz bu olayları Black October başlığı altında topladı]]. Kasımda nginx duyurularıyla birlikte [[nov|Black November]] ifadesi de sektör yazılarında yer buldu. Güvenlik camiasında bu iki isim, duyuruların yoğunlaştığı dönemi anlatmak için kullanılıyor.",
        "[[medium|Abby Kearns’ün yıl sonu değerlendirmesinde]] değindiği artışı, tüm yılların toplamıyla yan yana koyunca şöyle bir tablo çıkıyor.",
        "@cveShare",
        "[[nvd|NVD]] kayıtlarının dörtte birinden fazlası tek bir yılda yayımlandı. Peki bu artışın ne kadarı yapay zekâdan kaynaklanıyor?",
        "[[firefox|Mozilla’nın Firefox 150 için paylaştığı sonuç]] iyi bir örnek. Bir AI modeliyle yapılan ilk değerlendirmede bulunan 271 zafiyet bu sürümde giderildi. [[kite|Black Kite’ın 2026’daki ilk 100 bin CVE’yi incelediği rapor]] başka bir ayrıntıya dikkat çekiyor. Bazı eski açık kaynak güvenlik duyurularına ancak bu yıl CVE verilmiş. Toplam sayıdan yola çıkarak AI’ın payını hesaplamak mümkün değil.",
        "Bir zafiyetin bugün duyurulması, geçen ay da aynı kodu çalıştıran bir servisi yakından ilgilendiriyor. O servisin bugün hangi sürümde olduğunu öğrenmek genelde kolay. Üç hafta önce dışarıdan gelen isteği hangi sürüm karşıladı? O sırada çalışan pod çoktan silindiyse, cevap dağıtım geçmişinde ve saklanan loglarda."
      ],
      [
        "02:05’te çalışan aramanın görmediği kayıt",
        "Baştaki örneğe dönelim. Bu kurgusal senaryoda saat 02:00’de WAF bir uygulamaya gelen sıra dışı istekleri kaydediyor. Saat 02:02’de uygulamanın servis hesabı, nadiren kullandığı bir kaynağa erişiyor. Uygulama logundaki istek ve oturum kimlikleri sayesinde iki hareket arasında bağlantı kurulabiliyor.",
        "Kural beş dakikada bir çalışıyor ve son 15 dakikayı tarıyor. Servis hesabına ait erişim kaydının olay zamanı 02:02. Ancak kayıt Splunk’ta **02:06:20**’de aranabilir hâle geliyor. Bu yüzden 02:05’te çalışan korelasyon kuralı, doğru zaman aralığını taradığı hâlde erişim kaydını göremiyor.",
        "@socClock",
        "Sadece ajanı devreye aldığınızda ilk karar beş dakika erkene geliyor. Alarm saati hâlâ 02:10. Ajan işe alarmdan sonra başladığı için kazanç inceleme tarafında.",
        "Şimdi ajanı kapatıp aramayı dakikada bir çalıştırın. 02:06’daki arama bile kaydı 20 saniyeyle kaçırıyor.",
        "Bu tip bir olayda geçmişe dönük aramayla birlikte zamanlanmış aramanın o gece ürettiği sonuçlara da bakmak gerekiyor. Splunk’ta `_time` olay zamanını, `_indextime` indeksleme zamanını gösteriyor. Bu fark iyi bir başlangıç. Aramanın gerçekten ne zaman başladığı, hangi aralığı taradığı ve kaydın o anda aranabilir olup olmadığı ayrıca kontrol edilmeli."
      ],
      [
        "İki kayıt da gelmişse?",
        "Küçük bir alan eşlemesi aynı tabloyu yaratabilir. Kimlik logunda işlemi yapan servis hesabı `actor` alanında, işlemden etkilenen kullanıcı ise `user` alanında olsun. Kural `stats count by user` ile çalışıyorsa sonuçlar gayet düzgün görünebilir. Yalnız, ekranda başka birinin hareketlerini topluyorsunuz.",
        "Bu hatayı yakalamanın pratik bir yolu, testte işlemi yapan ve işlemden etkilenen hesapları farklı seçmek. Alarmda hangi hesabın adı görünüyor? İki rolü de aynı test hesabı üstlendiğinde bu ayrıntı kolayca gözden kaçıyor.",
        "[[ms|Microsoft’un ARTEX analizinde]] kısa sürede çeşitlenen istekler ve yanıta göre değişen davranışlar öne çıkıyor. Yetkili bir güvenlik taraması da WAF’ta benzer bir iz bırakabilir. Ayrım için tarama takvimi, uygulama oturumu ve o oturumla ilişkilendirilen kimliğin sonraki hareketleri birlikte değerlendirilmeli. Bir trafik artışından yola çıkarak kullanılan aracın adını koymak zor."
      ],
      [
        "Agentic SOC’ta ikinci sorgu",
        "Bir analistin önüne aynı servis hesabı için şu iki nottan birinin düştüğünü düşünün.",
        ">Son 30 günde bu hesaptan aynı kaynağa erişim görülmedi.",
        ">Son 30 günün 12 gününde ilgili log kaynağından hiç veri gelmedi. Kalan 18 günde bu hesaptan aynı kaynağa erişim görülmedi.",
        "İlk cümle hesabın bu kaynağa ilk defa eriştiği izlenimini verebilir. İkinci not ise analiste eksik 12 günü başka bir kaynaktan kontrol etmesi için bir gerekçe veriyor.",
        "Bir Blue Team ajanının katkısı tam burada ölçülebilir. Erişim geçmişi sorgusu boş döndüğünde ajan aynı zaman aralığındaki log akışını kontrol edebilir. Akışta kesinti varsa uygulamanın denetim kayıtlarına dönebilir. Kubernetes’te aynı isimli iki servis hesabına rastlarsa namespace, pod UID’si ve olay anındaki deployment üzerinden hangisinin bu oturuma ait olduğunu araştırabilir.",
        "GitHub’daki [[git|SIEMTriage projesi]] bu iş bölümü için incelenebilecek örneklerden biri. Ajan salt okunur araçlarla çalışıyor ve kararını destekleyen kayıtları analiste sunuyor. Servis hesabını kapatmak veya bir pod’u izole etmek gibi üretimi etkileyebilecek işlemlerde onay analistte kalmalı.",
        "Phishing kuyruğunda ise aynı bağlantı 50 kişiye ulaşmış olabilir. Aralarından biri bağlantıya tıklamışsa o kullanıcıya ait oturumları kontrol etmek, kalan 49 mail için ayrı ayrı özet üretmekten daha acil.",
        "[[trial|Microsoft’un 167 analistle yaptığı phishing triage deneyinde]] bir grup, ajanın sıraladığı kuyruğu gördü ama ajanın yorumlarını görmedi. Araştırmacılar deneydeki verimlilik artışının yaklaşık %83’ünü önceliklendirmeye bağladı. Bazen en faydalı otomasyon, doğru mailin önce açılmasını sağlıyor."
      ],
      [
        "Tespit süresini neyle kıyaslamalı?",
        "[[dark|Darktrace Signal Labs’in kontrollü ARTEX denemelerinde]] ajanın ilk hareketi ile ilk tespit arasındaki medyan süre **üç dakikanın altında**. İlk tespitten ilk engelleme aksiyonuna kadar geçen medyan süre ise **22 saniye**. Bu ölçümler laboratuvar ortamında alınmış.",
        "Microsoft’un beş dakikalık vakasından bu üç dakikayı çıkarıp SOC’a iki dakika kaldığını söylemek cazip. Oysa bir tarafta GitHub’daki ilk aramadan veri çıkışına uzanan gerçek bir vaka, diğer tarafta ilk hareketin gözlemlenebildiği kontrollü bir ağ var. İki kronometre farklı anlarda başlıyor.",
        "Bir playbook’un katkısını ölçmek için aynı vaka setini ajan açıkken ve kapalıyken, kayıtların geliş sırasını ve gecikmesini koruyarak tekrar oynatmak daha anlamlı. Bütün logları baştan SIEM’e yüklemek, gece 02:05’te yaşanan sorunu testten siler.",
        "İlk gözlemlenebilir hareketten alarma, alarmdan analistin ilk kararına, karardan müdahaleye kadar geçen süreler ayrı ayrı tutulmalı. Bir de hiç alarm üretmeyen vakalar var."
      ]
    ],
    "en": [
      "ARTEX and the first five minutes in the SOC",
      "The scheduled search ran at 02:05 and returned nothing. Run the same query over the same time range in the morning and both records are there. Why was there no alert overnight?",
      [
        "Where did the five minutes start?",
        "In [[five|a November 5 investigation]], Microsoft describes five minutes between an AI agent starting a search on GitHub and taking data from Azure Key Vault. The report covers attacks involving ARTEX. For this particular observation, Microsoft refers to an AI agent without naming the tool.",
        "That entire sequence could fit between two runs of a scheduled search. The target organization might never see the initial GitHub search in its logs. The start of an incident can be a lot easier to pinpoint in a report than on a live console.",
        "ARTEX is a penetration testing platform that coordinates multiple AI agents. An operator sets an objective. The agents split the work and use the results of one step to decide what to do next. [[google|Google Threat Intelligence Group]] and [[cert|CERT-EU]] have documented how this plays out in intrusions.",
        "Another number turns up in [[crowd|CrowdStrike’s VAPOR PANDA report]]. On the fastest tasks, ARTEX agents reported the first high or critical finding between 11 minutes and 2.5 hours after task creation.",
        "Eleven minutes comes up twice in that report. In a separate observation, 129 of 135 accounts at one organization were locked out in that time. One measurement ends with an agent reporting a finding. The other ends with people unable to sign in."
      ],
      [
        "From Black October into November",
        "While PHP2Shell was in the news, incident reports kept coming in from developer platforms. [[wiz|Wiz put together a timeline under the name Black October]]. The nginx advisories in November prompted references to [[nov|Black November]] as well. Both labels come from industry commentary.",
        "[[medium|Abby Kearns’ year in review]] discusses the rise in disclosures. Here’s how this year’s volume compares with the entire published record.",
        "@cveShare",
        "More than a quarter of the records in the [[nvd|NVD]] were published in a single year. How much of that can be attributed to AI?",
        "[[firefox|Mozilla’s Firefox 150 release]] fixed 271 vulnerabilities found during an initial evaluation with an AI model. Meanwhile, [[kite|Black Kite’s report on the first 100,000 CVEs of 2026]] points to older open source advisories that only received CVEs this year. The total alone can’t tell us what share came from AI.",
        "A disclosure today can matter to a service that ran the same code last month. Finding the version in production today is often straightforward. Which version handled an external request three weeks ago? Once that pod is gone, the answer depends on deployment history and log retention."
      ],
      [
        "The record the 02:05 search missed",
        "Take a fictional night shift. At 02:00 a WAF records unusual requests to an application. At 02:02 the application’s service account accesses a resource it rarely touches. Request and session IDs in the application logs connect the two events.",
        "The rule runs every five minutes and looks back 15 minutes. The service account’s access log entry has an event time of 02:02, but it only becomes searchable in Splunk at **02:06:20**. The 02:05 correlation search misses the entry even though its time window covers the event.",
        "@socClock",
        "Enable just the agent and the analyst reaches a decision five minutes earlier. The alert still fires at 02:10. The agent starts work after the alert, so the time saving comes during review.",
        "Now turn off the agent and run the search every minute. Even the 02:06 run misses the record by 20 seconds.",
        "Compare the morning query with the results saved by the overnight job. In Splunk, `_time` records the event time and `_indextime` records when the event was indexed. Check when the job actually ran, the window it searched, and whether the record was searchable at that point."
      ],
      [
        "What if both records arrived?",
        "A field mapping can produce the same outcome. Suppose the identity log stores the service account that performed an action in `actor` and the affected user in `user`. A rule using `stats count by user` may return plausible results while grouping activity under the wrong identity.",
        "Test with two distinct accounts. Which one appears on the alert? Using the same account for both roles can hide a mapping error.",
        "[[ms|Microsoft’s ARTEX analysis]] describes bursts of varied requests that change in response to earlier results. An authorized scanner could leave similar WAF records. Check the scan schedule, the application session and the identity’s next actions together. A traffic spike alone is a poor basis for attributing activity to a specific tool."
      ],
      [
        "The second query in an agentic SOC",
        "Consider two notes an analyst might receive about the same service account.",
        ">No access to this resource was observed for this account in the past 30 days.",
        ">The log source sent no data on 12 of the past 30 days. No access was observed on the remaining 18 days.",
        "The first note makes a first-ever access sound plausible. The second gives the analyst a reason to check the missing 12 days against another source.",
        "When the initial access-history query returns nothing, a blue team agent can check log coverage over the same period. If there’s a gap, it can turn to application audit records. If two Kubernetes service accounts share a name, it can check the namespace, pod UID and deployment that existed at the time of the session.",
        "[[git|SIEMTriage on GitHub]] is an example of this division of work. An agent uses read-only tools and returns supporting records to the analyst. Actions that could interrupt production, such as disabling an account or isolating a pod, should require analyst approval.",
        "In a phishing queue, the same link might have reached 50 people. If one person clicked, checking that person’s sessions is more urgent than summarizing the other 49 messages.",
        "In [[trial|Microsoft’s phishing triage study with 167 analysts]], one group saw the queue in the order the agent chose without seeing the agent’s verdicts. The researchers attributed about 83% of the productivity gain in the experiment to prioritization. Sometimes the most useful automation gets the right email opened first."
      ],
      [
        "Which detection times are comparable?",
        "In [[dark|Darktrace Signal Labs’ controlled ARTEX runs]], the median time from the agent’s first action to detection was **under three minutes**. The median from first detection to the first blocking action was **22 seconds**. These results came from a lab.",
        "It’s tempting to subtract those three minutes from Microsoft’s five and give the SOC two minutes to respond. One clock starts with a GitHub search in a real incident. The other starts with an observable action on a controlled network.",
        "To test a playbook, replay the same cases with and without the agent, preserving the original arrival order and delays. Loading every event into the SIEM in advance designs the 02:05 problem out of the test.",
        "Track the first observable event to alert, the alert to the analyst’s first decision, and the decision to containment separately. Count the cases that never fired an alert too."
      ]
    ]
  }
];
