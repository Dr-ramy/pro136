'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ContentSection() {
  const [isExpandedIntro, setIsExpandedIntro] = useState(false);
  const [isExpandedGoals, setIsExpandedGoals] = useState(false);



  return (
    <div dir="rtl" className="container mx-auto px-4 py-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 4: Authors */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">المؤلفون</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col grow custom-font text-sm sm:text-base p-4">
        <div>
            <p>
            <strong> اعداد:</strong>
            <br />-   اياد عبود مجيد المفرجي
            <br />
            <br /> <strong> إشراف:</strong>
            <br />- أ.د/ أماني على السيد رجب
            <br />- أستاذ المناهج وطرق تدريس الدراسات الاجتماعية ورئيس القسم
            <br />- كلية التربية جامعة المنصورة           
            <br />
            <br /> <strong> إشراف:</strong>
            <br />-  أ. م. د.  تهاني عطية محمود البنا
            <br />- أستاذ المناهج وطرق تدريس الدراسات الاجتماعية المساعد
            <br />- كلية التربية جامعة المنصورة
            </p>

        </div>
      </CardContent>
    </Card>

    {/* Card 1: Introduction */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">مقدمة</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
              في ظل التطور المتسارع في تكنولوجيا التعليم، أصبح توظيف البرامج الإلكترونية التفاعلية ضرورة ملحّة لتحسين عملية التعلم والتعليم. وتُعد مادة الجغرافيا من المواد الدراسية التي تتطلب أساليب تدريس حديثة تساعد على تنمية التفكير والتحليل لدى الطلاب.
            {!isExpandedIntro && <span className="dot"> ...</span>}
            {isExpandedIntro && (
              <span className="moreText">
              وتقوم النظرية التواصلية على التعلم من خلال التفاعل وتبادل المعرفة باستخدام الوسائط الرقمية وشبكات الاتصال الحديثة. وانطلاقًا من ذلك، يهدف هذا البحث إلى تصميم برنامج إلكتروني تفاعلي في مادة الجغرافيا قائم على النظرية التواصلية. ويسعى البرنامج إلى تنمية التفكير التباعدي لدى طلاب الصف الخامس الأدبي، لما له من دور في تعزيز الإبداع وتعدد الحلول للمشكلات الجغرافية. كما يركز البرنامج على تنمية بعض المهارات التكنولوجية اللازمة للتعامل مع أدوات التعلم الإلكتروني بكفاءة. ويعتمد البرنامج على أنشطة تفاعلية ووسائط متعددة تشجع الطلاب على المشاركة الإيجابية. ويسهم ذلك في جعل المتعلم محورًا للعملية التعليمية بدلًا من متلقٍ سلبي للمعلومات. ومن المتوقع أن يحقق البرنامج فاعلية في تحسين نواتج التعلم ومواكبة متطلبات العصر الرقمي.              
              </span>
            )}
          </p>
        </div>
        <div className="mt-auto flex justify-end pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpandedIntro(!isExpandedIntro)}
          >
            {isExpandedIntro ? "إخفاء" : "المزيد"}
          </Button>
        </div>
      </CardContent>
    </Card>

    {/* Card 2: Goals */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">الأهداف</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
            <strong>	الأهداف العامة :</strong>
<br />-يهدف البرنامج إلى تنمية التفكير التباعدي وبعض المهارات التكنولوجية لدى طلاب الصف الخامس الادبي بدولة العراق.
<br /><strong>	الأهداف الخاصة للبرنامج:</strong> 
<br />-تنمية مهارات الاتصال وتصفح شبكة الانترنت لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-نمية مهار المهارات الأساسية لاستخدام جوجل إرث لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية مهارات تحديد المواقع GPS لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية البحث عن المعلومات لدى طلاب الصف الخامس الادبي بدولة العراق.
 {!isExpandedGoals && <span className="dot"> ...</span>}
            {isExpandedGoals && (
              <span className="moreText">
<br />-تنمية التواصل الرقمي لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية مهارات تحليل البيانات الرقمية لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية مهارات التفاعل مع المحتوى الرقمي لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية مهارات التفاعل مع المحتوى الرقمي لدى طلاب الصف الخامس الادبي بدولة العراق.
<br />-تنمية مهارات الطلاقة والمرونة والاصالة والحساسية للمشكلات لدى طلاب الصف الخامس الادبي بدولة العراق.

            </span>
            )}
          </p>
        </div>
        <div className="mt-auto flex justify-end pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpandedGoals(!isExpandedGoals)}
          >
            {isExpandedGoals ? "إخفاء" : "المزيد"}
          </Button>
        </div>
      </CardContent>
    </Card>

    {/* Card 3: Content */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">المحتوى</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
<strong> الغلاف الحيوي </strong>
<br />- الدرس الأول: الغلاف الحيوي وأهميته.
<br />- الدرس الثاني: المملكة النباتية.
<br />- الدرس الثالث: الأقاليم الحيوية في العالم(الغابات).
<br />- الدرس الرابع: الأقاليم الحيوية في العالم(الحشائش).
<br />- الدرس الخامس: الأقاليم الحيوية في العالم(الصحاري).
 </p>
        </div>
      </CardContent>
    </Card>


  </div>
</div>

  );
}
