import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, HelpCircle } from 'lucide-react';

const FAQs = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      category: 'عمومی',
      icon: '❓',
      questions: [
        {
          q: 'What is Vireka?',
          a: 'ملکا مجموعه‌ای از زیورآلات نقره را با تمرکز بر طراحی چشم‌نواز، کیفیت ساخت و انتخاب‌های ماندگار عرضه می‌کند. دسته‌بندی محصولات شامل گردنبند، گوشواره، انگشتر، دستبند و ست‌های ویژه است.',
        },
        {
          q: 'Where is Vireka located?',
          a: 'ملکا فروشگاهی ایرانی در حوزه زیورآلات نقره است. اطلاعات محصولات، مشخصات، قیمت و روش‌های سفارش از طریق صفحات فروشگاه در دسترس قرار می‌گیرد.',
        },
        {
          q: 'How can I contact customer support?',
          a: 'برای ارتباط با پشتیبانی، از فرم صفحه «تماس با ما» استفاده کنید یا با شماره تماس درج‌شده در پایین سایت ارتباط بگیرید.',
        },
      ],
    },
    {
      category: 'سفارش‌ها & Shipping',
      icon: '📦',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'زمان ارسال به شهر مقصد، روش ارسال و شرایط شرکت حمل‌ونقل بستگی دارد. زمان تقریبی و هزینه نهایی پیش از ثبت سفارش اعلام می‌شود.',
        },
        {
          q: 'Do you offer international shipping?',
          a: 'محدوده ارسال و امکان تحویل هر سفارش بر اساس نشانی مقصد و روش‌های فعال ارسال مشخص می‌شود. جزئیات پیش از نهایی‌کردن سفارش نمایش داده خواهد شد.',
        },
        {
          q: 'How can I track my order?',
          a: 'پس از ارسال سفارش، اطلاعات پیگیری در اختیار شما قرار می‌گیرد. با استفاده از شناسه سفارش می‌توانید وضعیت آن را در بخش پیگیری سفارش بررسی کنید.',
        },
        {
          q: 'What payment methods do you accept?',
          a: 'روش‌های پرداخت فعال در زمان ثبت سفارش نمایش داده می‌شوند. فقط از روش‌هایی استفاده کنید که در درگاه یا صفحه پرداخت رسمی فروشگاه ارائه شده‌اند.',
        },
      ],
    },
    {
      category: 'بازگشت و تعویض کالا',
      icon: '🔄',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'درخواست بازگشت کالا مطابق شرایط اعلام‌شده فروشگاه و پس از بررسی وضعیت کالا انجام می‌شود. کالا باید همراه بسته‌بندی و متعلقات اصلی بازگردانده شود؛ شرایط استثنا پیش از خرید باید بررسی شود.',
        },
        {
          q: 'How do I initiate a return?',
          a: 'برای ثبت درخواست، از بخش تماس با ما با پشتیبانی ارتباط بگیرید و شماره سفارش و علت درخواست را اعلام کنید.',
        },
        {
          q: 'When will I receive my refund?',
          a: 'زمان و روش بازپرداخت پس از دریافت و بررسی کالای مرجوعی و با توجه به روش پرداخت هماهنگ می‌شود.',
        },
        {
          q: 'Can I exchange an item for a different size or design?',
          a: 'امکان تعویض به نوع کالا، موجودی و شرایط فروش بستگی دارد. پیش از ارسال کالا، حتماً با پشتیبانی هماهنگ کنید.',
        },
      ],
    },
    {
      category: 'محصول Information',
      icon: '💎',
      questions: [
        {
          q: 'What materials are used in your jewelry?',
          a: 'تمرکز مجموعه بر زیورآلات نقره با عیار اعلام‌شده در مشخصات هر محصول است. جنس، عیار، وزن، نوع آبکاری و ویژگی نگین باید در صفحه همان محصول بررسی شود.',
        },
        {
          q: 'Are your diamonds certified?',
          a: 'وجود گواهی اصالت یا مشخصات سنگ، در صورت ارائه، در توضیحات همان محصول درج می‌شود. برای دریافت جزئیات بیشتر می‌توانید پیش از خرید از پشتیبانی سؤال کنید.',
        },
        {
          q: 'Do you offer customization services?',
          a: 'برای بررسی امکان سفارش‌سازی یا ساخت طرح اختصاصی، نمونه و جزئیات موردنظر خود را از طریق صفحه تماس با ما برای مجموعه ارسال کنید.',
        },
        {
          q: 'How should I care for my jewelry?',
          a: 'برای نگهداری بهتر، زیورآلات نقره را دور از رطوبت و مواد شیمیایی نگه دارید، پس از استفاده با پارچه نرم تمیز کنید و جداگانه در جعبه یا کیسه مناسب قرار دهید. راهنمای نگهداری نقره را نیز مطالعه کنید.',
        },
      ],
    },
    {
      category: 'راهنمای اندازه',
      icon: '📏',
      questions: [
        {
          q: 'How do I find my ring size?',
          a: 'برای انتخاب سایز انگشتر، راهنمای اندازه‌گیری سایت را ببینید. اندازه‌گیری دقیق با ابزار استاندارد یا کمک متخصص نتیجه مطمئن‌تری می‌دهد.',
        },
        {
          q: 'Do you offer adjustable rings?',
          a: 'قابلیت تنظیم سایز فقط در محصولاتی وجود دارد که این ویژگی در مشخصاتشان درج شده باشد. پیش از سفارش، مشخصات همان محصول را بررسی کنید.',
        },
        {
          q: 'What if the ring doesn\'t fit after purchase?',
          a: 'اگر سایز انتخابی مناسب نبود، پیش از هر اقدامی با پشتیبانی تماس بگیرید تا امکان تعویض یا اصلاح با توجه به شرایط همان محصول بررسی شود.',
        },
      ],
    },
    {
      category: 'حساب کاربری و امنیت',
      icon: '🔐',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'از بخش «ثبت‌نام» اطلاعات خواسته‌شده را وارد کنید و مراحل تأیید حساب را تکمیل کنید. روش‌های ورود یا ثبت‌نامی را انتخاب کنید که در همان صفحه فعال هستند.',
        },
        {
          q: 'What are the benefits of creating an account?',
          a: 'با ایجاد حساب کاربری می‌توانید اطلاعات حساب، سفارش‌ها و فهرست علاقه‌مندی‌های خود را مدیریت کنید.',
        },
        {
          q: 'Is my payment information secure?',
          a: 'اطلاعات پرداخت را فقط در درگاه رسمی و امنی وارد کنید که هنگام ثبت سفارش به شما نمایش داده می‌شود. از ارسال رمز پویا یا اطلاعات محرمانه کارت برای اشخاص خودداری کنید.',
        },
        {
          q: 'How do I update my account information?',
          a: 'وارد حساب کاربری شوید و از بخش «حساب کاربری» اطلاعات شخصی و نشانی‌های خود را مدیریت کنید.',
        },
      ],
    },
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      q =>
        q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.a.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <HelpCircle className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">پرسش‌های متداول</h1>
          <p className="text-xl md:text-2xl text-gray-300">پاسخ پرسش‌های پرتکرار خود را پیدا کنید</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="جست‌وجو در پرسش‌ها..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/5 border-purple-500/20 text-white placeholder:text-gray-500"
            />
          </div>
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="container mx-auto px-4 py-16">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl">No results found for "{searchTerm}"</p>
            <p className="text-gray-500 mt-2">عبارت دیگری جست‌وجو کنید یا دسته‌بندی‌ها را ببینید</p>
          </div>
        ) : (
          filteredCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <Card className="bg-white/5 border-purple-500/20 mb-6">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <span className="text-3xl">{category.icon}</span>
                    {category.category}
                  </CardTitle>
                </CardHeader>
              </Card>

              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, questionIndex) => (
                  <AccordionItem
                    key={questionIndex}
                    value={`${categoryIndex}-${questionIndex}`}
                    className="bg-white/5 border-purple-500/20 rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-white hover:text-purple-300 text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-300 pt-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))
        )}
      </div>

      {/* Still Have Questions */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8 text-center">
            <HelpCircle className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">هنوز پرسشی دارید؟</h3>
            <p className="text-gray-300 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Contact Support
              </Button>
              <Button variant="outline" className="border-purple-500 text-purple-300 hover:bg-purple-500/10">
                Start زنده Chat
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQs;