const FAQ = () => {
  const faqs = [
    {
      question: "How does the AI automation work?",
      answer:
        "Our AI learns from your team's patterns and automatically suggests task assignments, optimal schedules, and identifies potential bottlenecks before they become problems.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes! You can cancel your subscription at any time. No long-term contracts or commitments required.",
    },
    {
      question: "Do you offer a free trial?",
      answer:
        "Absolutely! We offer a 14-day free trial with full access to all features. No credit card required.",
    },
    {
      question: "How secure is my data?",
      answer:
        "We use enterprise-grade encryption and are SOC 2 Type II certified. Your data is stored securely and backed up daily.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 gradient-text">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card p-6">
              <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
              <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
