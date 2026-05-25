const DashboardPage = () => {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-12">

          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
            Enabler-S Control Center
          </p>

          <h1 className="text-5xl font-bold">
            Enterprise Dashboard
          </h1>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          {[
            { title: "Total Leads", value: "128" },
            { title: "AI Interactions", value: "3,240" },
            { title: "Active Jurisdictions", value: "42" },
            { title: "Compliance Requests", value: "89" },
          ].map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >

              <p className="text-gray-400">
                {item.title}
              </p>

              <h2 className="text-4xl font-bold mt-3">
                {item.value}
              </h2>

            </div>

          ))}

        </div>

        {/* Recent Leads */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-8">
            Recent Consultation Requests
          </h2>

          <div className="space-y-4">

            {[
              {
                name: "John Doe",
                company: "Fintech Global",
                country: "UAE",
              },
              {
                name: "Sarah Smith",
                company: "AI Ventures",
                country: "Singapore",
              },
            ].map((lead, index) => (

              <div
                key={index}
                className="bg-black/40 border border-white/10 rounded-2xl p-6 flex items-center justify-between"
              >

                <div>
                  <h3 className="font-semibold">
                    {lead.name}
                  </h3>

                  <p className="text-gray-400">
                    {lead.company}
                  </p>
                </div>

                <div className="text-purple-400">
                  {lead.country}
                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </main>
  );
};

export default DashboardPage;