const PrivacyPolicy = () => {
    const sections = [
      {
        title: "Information We Collect",
        content:
          "We collect personal details such as your name, email address, mobile number, and payment-related information when you use our platform. We may also collect device and usage data to improve performance and security.",
      },
      {
        title: "How We Use Your Information",
        content:
          "Your data is used to process transactions, provide customer support, send notifications, and enhance user experience. We may also use it to inform you about new features and updates.",
      },
      {
        title: "Data Security",
        content:
          "We implement industry-standard security practices to safeguard your information. All transactions are encrypted, and sensitive data is handled with strict protection measures.",
      },
      {
        title: "Sharing of Information",
        content:
          "We do not sell your personal data. Information may be shared with trusted partners or payment providers only to complete transactions or comply with legal requirements.",
      },
      {
        title: "Cookies & Tracking",
        content:
          "We use cookies and similar technologies to improve functionality, analyze traffic, and personalize your experience. You can manage cookie preferences through your browser settings.",
      },
      {
        title: "User Rights",
        content:
          "You have the right to access, update, or delete your personal information. You may also opt out of certain communications at any time.",
      },
      {
        title: "Policy Updates",
        content:
          "We may update this Privacy Policy periodically. Changes will be reflected on this page with an updated revision date.",
      },
      {
        title: "Contact Us",
        content:
          "If you have any questions regarding this Privacy Policy, please contact us at support@yourapp.com.",
      },
    ];
  
    return (
      <div className="w-full bg-[#F9FAFB] py-16 px-4">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="text-center flex flex-col gap-4">
            <h1 className="text-4xl font-semibold text-gray-900">
              Privacy Policy
            </h1>
            <p className="text-gray-500 text-sm">
              Last Updated: January 2026
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto leading-7">
              Your privacy matters to us. This policy explains how we collect,
              use, and protect your information while using our platform.
            </p>
          </div>
  
          {/* Sections */}
          <div className="grid gap-6">
            {sections.map((section, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {index + 1}. {section.title}
                </h2>
                <p className="text-gray-600 leading-7">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
  
        </div>
      </div>
    );
  };
  
  export default PrivacyPolicy;