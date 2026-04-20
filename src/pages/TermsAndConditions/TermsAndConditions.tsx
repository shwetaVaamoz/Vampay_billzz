const TermsAndConditions = () => {
  const sections = [
    {
      title: "Use of Services",
      content:
        "Our platform allows users to make payments for services such as mobile recharge, utility bills, and other financial transactions. You agree to use the platform only for lawful purposes and provide accurate information.",
    },
    {
      title: "User Responsibilities",
      content:
        "You are responsible for maintaining the confidentiality of your account details and ensuring that all information provided is correct. Any activity under your account is your responsibility.",
    },
    {
      title: "Payments & Transactions",
      content:
        "All payments are subject to successful authorization by payment providers. We are not responsible for delays or failures caused by banks, payment gateways, or network issues.",
    },
    {
      title: "Fees & Charges",
      content:
        "Certain transactions may include service charges, which will be clearly displayed before completing the payment.",
    },
    {
      title: "Refund Policy",
      content:
        "Refunds depend on the respective service providers. Failed transactions will be refunded within a reasonable timeframe.",
    },
    {
      title: "Limitation of Liability",
      content:
        "We are not liable for any damages arising from the use or inability to use our services.",
    },
    {
      title: "Privacy",
      content:
        "Your use of our services is also governed by our Privacy Policy.",
    },
    {
      title: "Changes to Terms",
      content:
        "We may update these Terms & Conditions at any time. Continued use means acceptance of updated terms.",
    },
    {
      title: "Contact Us",
      content:
        "For any queries, contact us at support@yourapp.com.",
    },
  ];

  return (
    <div className="w-full bg-[#F9FAFB] py-16 px-4">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-4">
          <h1 className="text-4xl font-semibold text-gray-900">
            Terms & Conditions
          </h1>
          <p className="text-gray-500 text-sm">
            Last Updated: January 2026
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto leading-7">
            Please read these terms carefully before using our platform. By
            accessing our services, you agree to comply with and be bound by
            these terms.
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

export default TermsAndConditions;