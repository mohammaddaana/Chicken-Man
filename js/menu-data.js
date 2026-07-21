const menuData = {
  
  // 1. البرغر
  burger: [
    { id: "b1",
       hasOptions: 1,
        basePrice: 3.00,
         mealPrice: 4.00,
          sandwichName: "سولو برغر",
           mealName: 0,  // 0 means no meal name, use sandwich name instead
            sandwichDesc: "خس، بندورة، مخلل، روست بيف، جبنة، هني ماسترد، صوص، كولسلو (صدر دجاج 200 غرام)",
             mealDesc: "صدر دجاج 200 غم ، خس ، مخلل ، جبنة ، بندورة ، روست بيف ، هني ماسترد ، صوص ، كولسلو ، جبنة، بطاطا ، ماتركس",
              img: "images/food/burger/b1.png" 
      },
    { id: "b2",
       hasOptions: 1,
        basePrice: 2.75,
         mealPrice: 3.75,
          sandwichName: "كلاسيك برغر",
           mealName: 0,
            sandwichDesc: "خس، بندورة، مخلل، جبنة، روست بيف، برجر صوص (صدر دجاج 200 غرام)",
             mealDesc: "صدر دجاج 200 غم ، خس ، مخلل ، جبنة ، بندورة ، روست بيف ، برغر صوص ، بطاطا ، ماتركس",
              img: "images/food/burger/b2.png" 
      },
    { id: "b3",
       hasOptions: 1,
        basePrice: 2.75,
         mealPrice: 3.75,
          sandwichName: "فايبر برغر",
           mealName: 0,
            sandwichDesc: "خس، بندورة， مخلل， هالبينو， هوت صوص， جبنة， روست بيف (صدر دجاج 200 غرام)",
             mealDesc: "صدر دجاج 200 غم، خس، مخلل، جبنة، بتدورة، روست بيف، هوت صوص， هالبينو， بطاطا， ماتركس",
              img: "images/food/burger/b3.png" 
      },
    { id: "b4",
       hasOptions: 1,
        basePrice: 2.75,
         mealPrice: 3.75,
          sandwichName: "سموك برغر",
           mealName: 0,
            sandwichDesc: "خس， بندورة， مخلل， جبنة， تيركي， صوص مدخن， هوني برغر (صدر دجاج 200 غرام)",
             mealDesc: "صدر دجاج 200 غم ، خس ، مخلل ، جبنة ، بندورة ، صوص مدخن ، برغر صوص ، تيركي ، بطاطا ، ماتركس",
              img: "images/food/burger/b4.png" 
      },
    { id: "b5",
       hasOptions: 1,
        basePrice: 3.00,
         mealPrice: 4.00,
          sandwichName: "مكس برغر",
           mealName: 0,
            sandwichDesc: "خس， بندورة， مخلل， مكس أجبان， تيركي， هوني تشيكن مان， هني ماسترد， صوص (صدر دجاج 200 غرام)",
             mealDesc: "صدر دجاج 200 غم ، خس ، مخلل ، مكس أجبان، بندورة ، صوص تشكن مان， صوص ، هني ماسترد ، تيركي ، بطاطا ، ماتركس",
              img: "images/food/burger/b5.png" 
      },
  ],

  // 2. السناكات

  snacks: [
    { id: "s1", 
        hasOptions: 1, 
          basePrice: 1.75, 
            mealPrice: 2.75, 
              sandwichName: "زنجر", 
                mealName: "وجبة زنجر", 
                  sandwichDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، تيركي", 
                    mealDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، تيركي ، بطاطا ، ماتركس", 
                      img: "images/food/snacks/s1.png" 
      },
    { id: "s2", 
        hasOptions: 1, 
          basePrice: 1.75, 
            mealPrice: 2.75, 
              sandwichName: "باربيكيو", 
                mealName: "وجبة باربيكيو", 
                  sandwichDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، باربيكيو صوص ، فطر ، بصل", 
                    mealDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، باربيكيو صوص ، فطر ، بصل ، بطاطا ، ماتركس", 
                      img: "images/food/snacks/s2.png" 
      },
    { id: "s3", 
        hasOptions: 1, 
          basePrice: 1.75, 
            mealPrice: 2.75, 
              sandwichName: "فاهيتا", 
                mealName: "وجبة فاهيتا", 
                  sandwichDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، فليفلة ملونة ، بصل ، زيتون أسود", 
                    mealDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، فليفلة ملونة ، بصل ، زيتون أسود ، بطاطا ، ماتركس", 
                      img: "images/food/snacks/s3.png" 
      },
    { id: "s4", 
        hasOptions: 1, 
          basePrice: 1.75, 
            mealPrice: 2.75, 
              sandwichName: "مكسيكي", 
                mealName: "وجبة مكسيكي", 
                  sandwichDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، بصل ، فطر ، هالبينو", 
                    mealDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، بصل ، فطر ، هالبينو ، بطاطا ، ماتركس", 
                      img: "images/food/snacks/s4.png" 
      },
    { id: "s5", 
        hasOptions: 1, 
          basePrice: 1.75, 
            mealPrice: 2.75, 
              sandwichName: "دجاج مسحب", 
                mealName: "وجبة دجاج مسحب", 
                    sandwichDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، بندورة ، سويت تشيلي ، بصل ، فطر", 
                      mealDesc: "صدر دجاج 200 غم ، خس ، مايونيز ، جبنة ، بندورة ، سويت تشيلي ، بصل ، فطر ، بطاطا ، ماتركس", 
                        img: "images/food/snacks/s5.png" 
        }
  ],
// 3. البروستد
  brosted: [
    // --- البروستد ---
    { id: "br1", hasOptions: 0, price: 3.50, name: "وجبة بروستد 4 قطع", desc: "1 مثومة، 1 كولسلو، 2 خبز، 1 بطاطا (حار / عادي).", img: "images/food/brosted/br1-2.png" },
    { id: "br2", hasOptions: 0, price: 6.50, name: "وجبة بروستد 8 قطع", desc: "2 كولسلو، 2 مثومة، 1 بطاطا، 3 خبز (حار / عادي).", img: "images/food/brosted/br1-2.png" },
    { id: "br3", hasOptions: 0, price: 9.50, name: "وجبة بروستد 12 قطعة", desc: "3 كولسلو، 3 مثومة، 4 خبز، 2 بطاطا (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "br4", hasOptions: 0, price: 12.50, name: "وجبة بروستد 16 قطعة", desc: "4 كولسلو، 4 مثومة، 2 بطاطا， 5 خبز (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "br5", hasOptions: 0, price: 16.50, name: "وجبة بروستد 20 قطعة", desc: "5 كولسلو، 5 مثومة، 3 بطاطا， 6 خبز، ماتركس (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "br6", hasOptions: 0, price: 19.50, name: "وجبة بروستد 24 قطعة", desc: "6 مثومة، 6 كولسلو، 3 بطاطا، ماتركس، 7 خبز (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "br7", hasOptions: 0, price: 24.25, name: "وجبة بروستد 32 قطعة", desc: "8 كولسلو، 8 مثومة، 4 بطاطا، 9 خبز، ماتركس (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "br8", hasOptions: 0, price: 30.50, name: "وجبة بروستد 40 قطعة", desc: "10 كولسلو، 10 مثومة، 5 بطاطا، 11 خبز، ماتركس (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    // --- الكرسبي ---
    { id: "cr1", hasOptions: 0, price: 3.00, name: "كرسبي 4 قطع", desc: "1 كولسلو، 1 مثومة، 1 بطاطا، 2 خبز (حار / عادي).", img: "images/food/brosted/br1-2.png" },
    { id: "cr2", hasOptions: 0, price: 5.50, name: "كرسبي 8 قطع", desc: "2 كولسلو، 2 مثومة، 1 بطاطا， 3 خبز (حار / عادي).", img: "images/food/brosted/br1-2.png" },
    { id: "cr3", hasOptions: 0, price: 10.25, name: "كرسبي 14 قطعة", desc: "3 كولسلو، 3 مثومة، 2 بطاطا， 4 خبز， ماتركس (حار / عادي).", img: "images/food/brosted/br3-8.png" },
    { id: "cr4", hasOptions: 0, price: 16.75, name: "وجبة عملاقة كرسبي 24 قطعة", desc: "6 كولسلو، 6 مثومة، 3 بطاطا， 5 خبز (حار / عادي).", img: "images/food/brosted/br3-8.png" }
  ],

  // 5. وجبات التوفير (تضم الخلطات + الأجنحة + البونليس)
  saving: [
    { id: "sav1", hasOptions: 0, price: 35.75, name: "بروستد 32 + كرسبي 20", desc: "12 كولسلو، 12 مثومة، 6 بطاطا، 11 خبز، ماتركس.", img: "images/food/brosted/saving/sav1.png" },
    { id: "sav2", hasOptions: 0, price: 18.25, name: "بروستد 12 + كرسبي 14", desc: "6 كولسلو، 6 مثومة، 4 بطاطا، 7 خبز، ماتركس.", img: "images/food/brosted/saving/sav1.png" },

    { id: "sav3", hasOptions: 0, price: 11.50, name: "بروستد 8 + كرسبي 8", desc: "4 كولسلو، 4 مثومة، 2 بطاطا، 5 خبز، ماتركس.", img: "images/food/brosted/saving/sav2.png" },
    { id: "sav4", hasOptions: 0, price: 17.50, name: "5 تشيكن برغر وجبات", desc: "5 وجبات تشيكن برغر كاملة مع البطاطا والمشروب.", img: "images/food/brosted/saving/sav4.png" },
    { id: "sav5", hasOptions: 0, price: 23.50, name: "3 تشيكن برغر + بروستد 8 + كرسبي 12", desc: "5 كولسلو، 5 مثومة، 4 بطاطا， 7 خبز， ماتركس.", img: "images/food/brosted/saving/sav5.png" },
    // الأجنحة والبونليس أُضيفت هنا 👇
    { id: "wg1", hasOptions: 0, price: 2.75, name: "أجنحة 10 قطع", desc: "1 مثومة، 1 كولسلو، 2 خبز، 1 بطاطا (حار / عادي).", img: "images/food/brosted/wg1-2.png" },
    { id: "wg2", hasOptions: 0, price: 5.00, name: "أجنحة 20 قطعة", desc: "2 مثومة، 2 كولسلو، 2 بطاطا، 3 خبز (حار / عادي).", img: "images/food/brosted/wg1-2.png" },
    { id: "bl1", hasOptions: 0, price: 3.50, name: "بونليس صحن كبير", desc: "قطع دجاج بونليس بدون عظم مقرمشة (حار / عادي).", img: "images/food/brosted/b1-2.png" },
    { id: "bl2", hasOptions: 0, price: 2.50, name: "بونليس صحن صغير", desc: "قطع دجاج بونليس بدون عظم مقرمشة (حار / عادي).", img: "images/food/brosted/b1-2.png" }
  ],

  // 5. وجبات الأطفال
  kids: [
    { id: "kd1", hasOptions: 0, price: 2.25, name: "وجبة أطفال: بروستد قطعتين", desc: "1 كولسلو، 1 مثومة، 1 خبز، 1 بطاطا.", img: "images/food/brosted/kids/kd1.png" },
    { id: "kd2", hasOptions: 0, price: 1.75, name: "وجبة أطفال: تشيكن برغر", desc: "صدر دجاج 100 غرام، خس، بندورة، مخلل، برجر صوص.", img: "images/food/brosted/kids/kd2.png" }
  ],

  // 6. البطاطا والإضافات
  fries: [
    { id: "sd1", hasOptions: 0, price: 0.70, name: "فرنش فرايز", desc: "بطاطا مقلية كلاسيكية.", img: "images/food/fries/sd1.png" },
    { id: "sd2", hasOptions: 0, price: 1.35, name: "ديبّرز", desc: "بطاطا ديبّرز المخصصة للغموس.", img: "images/food/fries/sd2.png" },
    { id: "sd3", hasOptions: 0, price: 1.50, name: "كريس كت", desc: "بطاطا كريس كت المقرمشة.", img: "images/food/fries/sd3.png" },
    { id: "sd4", hasOptions: 0, price: 1.25, name: "بطاطا ودجز", desc: "أصابع بطاطا ودجز متبلة.", img: "images/food/fries/sd4.png" },
    { id: "sd5", hasOptions: 0, price: 1.40, name: "بطاطا كيرلي", desc: "بطاطا كيرلي حلزونية مقرمشة.", img: "images/food/fries/sd5.png" },

    { id: "sd6", hasOptions: 0, price: 1.10, name: "هاش براون (3 حبات)", desc: "3 قطع هاش براون مقرمشة.", img: "images/food/fries/sd6.png" },
    { id: "sd7", hasOptions: 0, price: 1.75, name: "أصابع موزاريلا (4 أصابع)", desc: "4 أصابع جبنة موزاريلا مقرمشة.", img: "images/food/fries/sd7.png" },
    { id: "sd8", hasOptions: 0, price: 1.00, name: "حلقات بصل (4 حلقات)", desc: "4 حلقات بصل مقرمشة.", img: "images/food/fries/sd8.png" },
    { id: "sd9", hasOptions: 0, price: 1.75, name: "كرات هالبينو (5 كرات)", desc: "5 كرات هالبينو حارة ومحشوة بالجبنة.", img: "images/food/fries/sd9.png" }
  ],

  // 7. الصوصات
  sauces: [
    { id: "sc1", hasOptions: 0, price: 1.00, name: "تشكيلة 4 أنواع صوص", desc: "اختيار 4 أنواع من الصوصات المفضلة.", img: "images/food/sauces/sa1.png" },
    { id: "sc2", hasOptions: 0, price: 0.30, name: "جبنة تشيدر", desc: "صوص جبنة التشيدر السائلة.", img: "images/food/sauces/sa2.png" },
    { id: "sc3", hasOptions: 0, price: 0.30, name: "علبة مثومة", desc: "صلصة الثوم الخاصة.", img: "images/food/sauces/sa3.png" },
    { id: "sc4", hasOptions: 0, price: 0.30, name: "سلطة كولسلو", desc: "سلطة ملفوف وجزر بالمايونيز.", img: "images/food/sauces/sa4.png" },
    { id: "sc5", hasOptions: 0, price: 0.30, name: "سويت تشيلي صوص", desc: "صوص حار حلو.", img: "images/food/sauces/sa5.png" },
    { id: "sc6", hasOptions: 0, price: 0.30, name: "باربيكيو صوص", desc: "صوص مدخن مميز.", img: "images/food/sauces/sa6.png" },
    { id: "sc7", hasOptions: 0, price: 0.30, name: "كوكتيل صوص", desc: "خلطة صوص كوكتيل الممتازة.", img: "images/food/sauces/sa7.png" },
    { id: "sc8", hasOptions: 0, price: 0.30, name: "رانتش صوص", desc: "صوص الرانتش الغني.", img: "images/food/sauces/sa8.png" },
    { id: "sc9", hasOptions: 0, price: 0.30, name: "تشكن مان", desc: "صوص تشكن مان المميز.", img: "images/food/sauces/sa9.png" },

  ],

  // 8. المشروبات
  drinks: [
    { id: "dr1", hasOptions: 0, price: 0.25, name: "مياه صغيرة", desc: "زجاجة مياه معدنية نقية.", img: "images/food/drinks/dr1.png" },
    { id: "dr2", hasOptions: 0, price: 0.35, name: "ماتركس (بيپسي)", desc: "مشروب غازي ماتركس كولا.", img: "images/food/drinks/dr2.png" },
    { id: "dr3", hasOptions: 0, price: 0.35, name: "ماتركس (سفن اب)", desc: "مشروب غازي ماتركس ليمون.", img: "images/food/drinks/dr3.png" },
    { id: "dr4", hasOptions: 0, price: 0.35, name: "ماتركس (ميرندا)", desc: "مشروب غازي ماتركس برتقال.", img: "images/food/drinks/dr4.png" },
    { id: "dr5", hasOptions: 0, price: 0.40, name: "عصير المراعي", desc: "عصير طازج ومتنوع.", img: "images/food/drinks/dr5.png" }
  ]


};


