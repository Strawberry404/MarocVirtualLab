# Guide Professeur Maroc — Maroc VirtualLab 3D (v2.2)
## دليل الأستاذ المغربي — المختبر الافتراضي المغربي ثلاثي الأبعاد

> **Public cible :** Professeurs de Physique-Chimie (`الفيزياء والكيمياء`) et d'Éveil Scientifique (`النشاط العلمي`) dans les écoles, collèges et lycées publics marocains (`1AP` → `2BAC` BIOF).
> **Objectif :** Utiliser **Maroc VirtualLab 3D** en classe sur **DataShow**, **100 % hors-ligne** en salle informatique, et exploiter les **30 Annales** liées aux **144 Labs 3D**.

---

## 1. Workflow Classe DataShow en 3 minutes (FR)

En début de séance, suivez ces **4 étapes chronométrées** pour animer un TP interactif devant toute la classe :

| Temps | Étape | Action dans Maroc VirtualLab 3D |
| :--- | :--- | :--- |
| **0:00 – 0:45** | **1. Ouvrir & Projeter** | Sélectionnez le niveau (`1AP`–`2BAC`) puis le cours/TP. Activez le **Mode Projection (DataShow)** dans l'**Espace Professeur** : les textes, formules KaTeX et afficheurs SI passent en grand format à fort contraste, lisibles depuis le fond de la salle. |
| **0:45 – 1:30** | **2. Masquer / Révéler** | Cliquez sur **Masquer les résultats** avant de lancer la simulation. Demandez aux élèves d'estimer la valeur ou l'allure de la courbe au tableau (ex. intensité $I$, pH à l'équivalence, portée $x_{\max}$), puis cliquez sur **Révéler** pour valider en 3D. |
| **1:30 – 2:15** | **3. QR Code Classe hors-ligne** | Affichez le **QR Code Classe** à l'écran du DataShow. Les élèves (en salle informatique ou sur tablette/smartphone en réseau local) scannent le code pour ouvrir exactement le même TP préconfiguré, **sans connexion internet**. |
| **2:15 – 3:00** | **4. Fiche Élève MEN PDF** | Cliquez sur **Fiche Élève PDF** pour générer et imprimer (ou projeter) la fiche de TP structurée selon les orientations officielles du **MEN** (objectif, matériel, protocole, tableau de mesures SI et questions d'exploitation). |

> **Astuce BIOF :** Utilisez le **Formulaire SI & Glossaire BIOF (`FR↔AR`)** intégré à la barre d'outils pour afficher instantanément un terme scientifique en français et en arabe au tableau sans quitter le Lab 3D.

---

<div dir="rtl">

## 1. سيناريو الحصة على المسلاط الضوئي (DataShow) في 3 دقائق (العربية)

في بداية الحصة، اتبع هذه **الخطوات الأربع السريعة** لتنشيط تجربة تفاعلية أمام جميع التلاميذ:

1. **الفتح والعرض (0:00 – 0:45) :** اختر المستوى الدراسي (`1AP` إلى `2BAC`) ثم الدرس أو المختبر ثلاثي الأبعاد. فعّل **وضع العرض (Mode Projection / DataShow)** من **فضاء الأستاذ** لتكبير القيم والصيغ الرياضية بوضوح عالٍ من آخر القسم.
2. **الإخفاء والإظهار (0:45 – 1:30) :** اضغط على **إخفاء النتائج (Masquer)** قبل تشغيل التجربة. اطلب من التلاميذ حساب المقدار الفيزيائي أو توقع شكل المنحنى على السبورة، ثم اضغط **إظهار (Révéler)** للتحقق التجريبي المباشر ثلاثي الأبعاد.
3. **رمز QR للقسم بدون إنترنت (1:30 – 2:15) :** اعرض **رمز QR الخاص بالقسم** على الشاشة ليلتحق التلاميذ مباشرة بنفس التجربة المضبوطة مسبقاً عبر الشبكة المحلية للقسم دون الحاجة إلى إنترنت.
4. **جذاذة التلميذ الرسمية PDF (2:15 – 3:00) :** اضغط على **تصدير جذاذة التلميذ PDF** للحصول على ورقة عمل مطابقة للتوجيهات التربوية الرسمية لوزارة التربية الوطنية (الأهداف، العدة التجريبية، جدول القياسات الدولية SI، والأسئلة).

</div>

---

## 2. Fonctionner 100 % Hors-Ligne en Salle Informatique (FR)

**Maroc VirtualLab 3D** ne nécessite **aucun compte**, **aucun serveur distant** et **aucune connexion internet** pendant le cours. Deux méthodes simples s'adaptent aux établissements publics :

### Option A — Installation PWA `v4` (1 clic par poste ou tablette)
1. Ouvrez l'application une première fois avec une connexion (ou depuis un partage de connexion mobile de 2 minutes).
2. Cliquez sur l'icône **« Installer l'application »** dans la barre d'adresse de Chrome / Edge (ou *Ajouter à l'écran d'accueil* sur Android/iOS).
3. Le Service Worker **PWA v4** met en cache les cours, annales et ressources : l'application démarre ensuite **100 % hors-ligne**, avec des raccourcis directs (**2BAC**, **3AC**, **Programme 100 %**) et un chargement initial allégé (**`-94 %` de JS**).

### Option B — Un seul PC Enseignant sert toute la salle informatique (Réseau local LAN / Wi-Fi)
Si les postes élèves n'ont pas internet mais sont reliés au même routeur/switch local (ou point d'accès Wi-Fi de classe) :

```bash
# Sur le PC enseignant (une seule fois après compilation)
npm run build

# Lancer le serveur local accessible par tous les postes de la classe
npm run preview -- --host
```

1. Le terminal affiche une adresse réseau locale du type `http://192.168.1.25:4173`.
2. Ouvrez cette adresse sur le PC enseignant, puis projetez le **QR Code Classe** : tous les postes/tablettes connectés au même réseau local accèdent instantanément aux **165 cours** et **144 Labs 3D**, sans internet.

---

<div dir="rtl">

## 2. التشغيل 100% بدون إنترنت في قاعة المعلوميات (العربية)

لا يحتاج التطبيق إلى حسابات أو خادم خارجي. يمكن تشغيله في المؤسسات العمومية بطريقتين:

- **الطريقة الأولى (تثبيت PWA v4) :** افتح التطبيق مرة واحدة ثم اضغط على **تثبيت التطبيق (Installer)** في المتصفح. بعد ذلك يعمل التطبيق بالكامل بدون إنترنت مع اختصارات مباشرة على الشاشة الرئيسية (`2BAC`، `3AC`، `البرنامج الكامل`).
- **الطريقة الثانية (خادم محلي على حاسوب الأستاذ) :** في قاعة المعلوميات المرتبطة بشبكة محلية (LAN/Wi-Fi)، شغّل الأمر `npm run preview -- --host` على حاسوب الأستاذ، ثم اعرض **رمز QR** على المسلاط الضوئي ليتصل جميع التلاميذ بالتطبيق محلياً بدون إنترنت.

</div>

---

## 3. Assigner des Annales (`2BAC`, `1BAC`, `3AC`) liées aux Labs 3D (FR)

La version **v2.2** intègre **30 Annales officielles** (Examens Nationaux `2BAC`, Régionaux `1BAC` et `3AC`) directement connectées aux simulations 3D correspondantes.

### Méthode recommandée en classe ou en devoir maison :
1. **Choisir le sujet :** Ouvrez la rubrique **Annales** et filtrez par niveau (**`2BAC`**, **`1BAC`** ou **`3AC`**) et domaine (Mécanique, Électricité, Ondes, Nucléaire, Chimie).
2. **Distribuer le sujet en PDF :** Cliquez sur **Exporter PDF** pour imprimer l'énoncé formaté (avec barème `/ 20` et formules KaTeX) ou le partager aux élèves.
3. **Corriger par l'expérience 3D :** Lors de la séance de correction, cliquez sur le bouton **« Ouvrir le Lab 3D associé »** présent sur l'annale :
   - Réglez les paramètres numériques exacts de l'examen dans la scène 3D (ex. résistance $R$, capacité $C$, angle de tir $\alpha$, concentration $C_a$).
   - Confrontez la valeur théorique calculée par les élèves avec la mesure affichée par l'oscilloscope, le pH-mètre ou le capteur virtuel.
4. **S'auto-évaluer en Mode Examen `/ 20` :** Invite les élèves à refaire le sujet en **Mode Examen chronométré** pour consolider la gestion du temps avant l'examen officiel.

---

<div dir="rtl">

## 3. استثمار الامتحانات الرسمية (`2BAC`، `1BAC`، `3AC`) المرتبطة بالمختبرات ثلاثية الأبعاد (العربية)

يضم الإصدار **v2.2** بنكاً من **30 امتحاناً رسمياً** (الامتحان الوطني `2BAC`، الجهوي `1BAC` و`3AC`) مرتبطة مباشرة بالمختبرات التفاعلية ثلاثية الأبعاد:

1. **اختيار الموضوع :** افتح قسم **الامتحانات (Annales)** وحدد المستوى (`2BAC` أو `1BAC` أو `3AC`) والمجال (الميكانيك، الكهرباء، الموجات، الكيمياء...).
2. **توزيع الموضوع بصيغة PDF :** استعمل زر **تصدير PDF** لطباعة نص الامتحان وسلم التنقيط `/ 20` كفرض منزلي أو محروس.
3. **التصحيح التفاعلي عبر المختبر 3D :** أثناء حصة التصحيح، اضغط على **فتح المختبر 3D المرتبط**، وأدخل القيم العددية للامتحان للتحقق التجريبي المباشر من النتائج المحسوبة على السبورة.

</div>

---

## Aide-mémoire rapide / ملخص سريع

- **Couverture officielle MEN :** `165 / 165` cours (`100 %`, `1AP` → `2BAC`)
- **Simulations :** `144` Labs 3D (`288` expériences : *Mode Labo* + *Application Réelle*)
- **Préparation examens :** `30` Annales (`2BAC`, `1BAC`, `3AC`) + export **PDF** + Mode Examen `/ 20`
- **Outils classe :** Mode Projection DataShow • Masquer/Révéler • QR Code Classe hors-ligne • Fiche Élève MEN PDF • Formulaire SI & Glossaire BIOF `FR↔AR`
