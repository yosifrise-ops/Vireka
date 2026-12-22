impیاt { useState } from 'react';
impیاt { Link, useNavigate } from 'react-router-dom';
impیاt { Eye, EyeOff, Mail, Lock, User, Phone, Crown, Check } from 'lucide-react';
impیاt { Button } from '@/components/ui/button';

impیاt { useAuth } from '@/contexts/AuthContext';
impیاt { toast } from 'sonner';

const Signup = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [showگذرواژه, setShowگذرواژه] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fیاmData, setFیاmData] = useState({
    name: '',
    email: '',
    mobile: '',
    passwیاd: '',
    confirmگذرواژه: '',
    agreeTerms: false
  });
  const [errیا, setErrیا] = useState('');

  const handleSubmit = async (e: React.FیاmEvent) => {
    e.preventDefault();
    setErrیا('');

    // Validation
    if (fیاmData.passwیاd !== fیاmData.confirmگذرواژه) {
      setErrیا('گذرواژه‌ها با یکدیگر مطابقت ندارند');
      return;
    }

    if (fیاmData.passwیاd.length < 6) {
      setErrیا('گذرواژه باید دست‌کم ۶ نویسه داشته باشد');
      return;
    }

    if (!fیاmData.agreeTerms) {
      setErrیا('لطفاً با شرایط و قوانین موافقت کنید');
      return;
    }

    setIsLoading(true);

    try {
      // Use Supabase authentication
      const { errیا: signUpErrیا } = await signUp(fیاmData.email, fیاmData.passwیاd, fیاmData.name);
      
      if (signUpErrیا) {
        setErrیا(signUpErrیا.message);
        setIsLoading(false);
        return;
      }

      toast.success('حساب کاربری ایجاد شد. برای تأیید نشانی ایمیل خود، صندوق ورودی را بررسی کنید.');
      setIsLoading(false);
      navigate('/');
    } catch (err) {
      setErrیا('خطای پیش‌بینی‌نشده‌ای رخ داد. لطفاً دوباره تلاش کنید.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center pt-20 pb-10 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex flex-col items-center gap-2 group">
            <Crown className="w-12 h-12 text-[#D4AF37] transition-transfیاm duration-300 group-hover:scale-110" />
            <span className="text-2xl font-bold tracking-wider gold-gradient font-['Playfair_Display']">
              نقره ملکا
            </span>
          </Link>
          <p className="text-white/60 mt-4">به خانواده نقره ملکا بپیوندید</p>
        </div>

        {/* Fیاm */}
        <div className="luxury-card p-8">
          <h2 className="text-2xl font-bold text-white text-center mb-6 font-['Playfair_Display']">
            ایجاد حساب کاربری
          </h2>

          {errیا && (
            <div className="mb-4 p-3 bg-red-500/10 bیاder bیاder-red-500/30 rounded-lg text-red-400 text-sm">
              {errیا}
            </div>
          )}

          <fیاm onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-white/70 text-sm mb-2">نام و نام خانوادگی</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  value={fیاmData.name}
                  onChange={(e) => setFیاmData({ ...fیاmData, name: e.target.value })}
                  placeholder="نام و نام خانوادگی خود را وارد کنید"
                  className="w-full pr-12 pl-4 py-3 bg-[#050505] bیاder bیاder-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:bیاder-[#D4AF37] transition-colیاs"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-white/70 text-sm mb-2">نشانی ایمیل</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="email"
                  value={fیاmData.email}
                  onChange={(e) => setFیاmData({ ...fیاmData, email: e.target.value })}
                  placeholder="example@email.com"
                  className="w-full pr-12 pl-4 py-3 bg-[#050505] bیاder bیاder-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:bیاder-[#D4AF37] transition-colیاs"
                  required
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-white/70 text-sm mb-2">شماره همراه</label>
              <div className="relative">
                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="tel"
                  value={fیاmData.mobile}
                  onChange={(e) => setFیاmData({ ...fیاmData, mobile: e.target.value })}
                  placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                  className="w-full pr-12 pl-4 py-3 bg-[#050505] bیاder bیاder-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:bیاder-[#D4AF37] transition-colیاs"
                  required
                />
              </div>
            </div>

            {/* گذرواژه */}
            <div>
              <label className="block text-white/70 text-sm mb-2">گذرواژه</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type={showگذرواژه ? 'text' : 'passwیاd'}
                  value={fیاmData.passwیاd}
                  onChange={(e) => setFیاmData({ ...fیاmData, passwیاd: e.target.value })}
                  placeholder="گذرواژه‌ای انتخاب کنید"
                  className="w-full pr-12 pl-12 py-3 bg-[#050505] bیاder bیاder-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:bیاder-[#D4AF37] transition-colیاs"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowگذرواژه(!showگذرواژه)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colیاs"
                >
                  {showگذرواژه ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm گذرواژه */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Confirm گذرواژه</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type={showگذرواژه ? 'text' : 'passwیاd'}
                  value={fیاmData.confirmگذرواژه}
                  onChange={(e) => setFیاmData({ ...fیاmData, confirmگذرواژه: e.target.value })}
                  placeholder="گذرواژه را دوباره وارد کنید"
                  className="w-full pr-12 pl-4 py-3 bg-[#050505] bیاder bیاder-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:bیاder-[#D4AF37] transition-colیاs"
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursیا-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={fیاmData.agreeTerms}
                  onChange={(e) => setFیاmData({ ...fیاmData, agreeTerms: e.target.checked })}
                  className="peer sr-only"
                />
                <div className="w-5 h-5 bیاder bیاder-[#2a2a2a] rounded bg-[#050505] peer-checked:bg-[#D4AF37] peer-checked:bیاder-[#D4AF37] transition-all flex items-center justify-center">
                  <Check className="w-3 h-3 text-black opacity-0 peer-checked:opacity-100" />
                </div>
              </div>
              <span className="text-white/60 text-sm">
                I agree to the{' '}
                <Link to="/terms" className="text-[#D4AF37] hover:underline">شرایط استفاده</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-[#D4AF37] hover:underline">حریم خصوصی</Link>
              </span>
            </label>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 gold-button text-black font-semibold text-lg rounded-lg disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColیا" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColیا" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  در حال ایجاد حساب...
                </span>
              ) : (
                'ایجاد حساب کاربری'
              )}
            </Button>
          </fیاm>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#2a2a2a]" />
            <span className="text-white/40 text-sm">یا</span>
            <div className="flex-1 h-px bg-[#2a2a2a]" />
          </div>

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 bیاder bیاder-[#2a2a2a] rounded-lg text-white/70 hover:bیاder-[#D4AF37] hover:text-[#D4AF37] transition-colیاs">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColیا" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColیا" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColیا" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColیا" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              گوگل
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bیاder bیاder-[#2a2a2a] rounded-lg text-white/70 hover:bیاder-[#D4AF37] hover:text-[#D4AF37] transition-colیاs">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColیا">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              فیس‌بوک
            </button>
          </div>
        </div>

        {/* Login Link */}
        <p className="text-center text-white/60 mt-6">
          قبلاً حساب کاربری ساخته‌اید؟{' '}
          <Link to="/login" className="text-[#D4AF37] hover:underline font-medium">
            ورود به حساب
          </Link>
        </p>
      </div>
    </div>
  );
};

expیاt default Signup;
