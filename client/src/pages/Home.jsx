import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BriefcaseBusiness,
  Search,
  ArrowRight,
  Users,
  FileText,
  Target,
  UserPlus,
  CheckCircle,
  Send,
  TrendingUp,
} from 'lucide-react'
import { getFeaturedJobs } from '../services/jobService'

function Home() {
  // Featured Jobs States
  const [featuredJobs, setFeaturedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch Featured Jobs from Backend
  useEffect(() => {
    const fetchFeaturedJobs = async () => {
      try {
        const data = await getFeaturedJobs()
        setFeaturedJobs(data.jobs)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load featured jobs'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedJobs()
  }, [])

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-blue-50">
        <div className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Find Your Next Opportunity
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Find a Job That
              <span className="text-blue-600"> Matches Your Ambition</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Discover exciting career opportunities, connect with employers
              and take the next step toward your professional future.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Explore Jobs <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-white transition"
              >
                Create Account
              </Link>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <BriefcaseBusiness size={32} className="text-blue-600" />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Your Career Starts Here
              </h2>

              <p className="text-gray-500 leading-7 mb-8">
                Explore opportunities that match your skills and career goals.
              </p>

              <div className="border-t pt-6 flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Search className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Discover Jobs</h3>
                  <p className="text-sm text-gray-500">
                    Find your next opportunity
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Users className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Connect with Employers
                  </h3>
                  <p className="text-sm text-gray-500">
                    Build your professional future
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Featured Jobs Section */}
      <section className="max-w-7xl mx-auto px-5 py-20">

        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm">
            OPPORTUNITIES
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Featured Jobs
          </h2>

          <p className="text-gray-500 mt-4">
            Explore some of the latest featured opportunities.
          </p>
        </div>

        {loading && (
          <p className="text-center text-gray-500">
            Loading featured jobs...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && featuredJobs.length === 0 && (
          <p className="text-center text-gray-500">
            No featured jobs available right now.
          </p>
        )}

        {!loading && !error && featuredJobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {featuredJobs.map((job) => (
              <div
                key={job._id}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start gap-3 mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {job.title}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {job.company}
                    </p>
                  </div>

                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-2 rounded-full">
                    Featured
                  </span>
                </div>

                <div className="space-y-3 text-sm text-gray-600">
                  <p>📍 {job.location}</p>
                  <p>💼 {job.jobType}</p>
                  <p>📂 {job.category}</p>
                  <p>💰 {job.salary}</p>
                </div>

                <div className="border-t mt-6 pt-5">
                  <Link
                    to={`/jobs/${job._id}`}
                    className="block text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}

          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/jobs"
            className="inline-block border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            View All Jobs
          </Link>
        </div>

      </section>

      {/* 3. Why Choose CareerConnect Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm">
              WHY CAREERCONNECT
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Why Choose CareerConnect?
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Everything you need to explore career opportunities and connect
              with the right employers in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Search size={30} className="text-blue-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Easy Job Search
              </h3>

              <p className="text-gray-500 leading-7">
                Explore available job openings and discover opportunities
                that match your interests and skills.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6">
                <FileText size={30} className="text-blue-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Simple Application
              </h3>

              <p className="text-gray-500 leading-7">
                Apply for available positions through a straightforward
                application process.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Target size={30} className="text-blue-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Career Opportunities
              </h3>

              <p className="text-gray-500 leading-7">
                Connect with recruiters and find opportunities to move
                forward in your professional journey.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section className="max-w-7xl mx-auto px-5 py-20">

        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm">
            GET STARTED
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            How CareerConnect Works
          </h2>

          <p className="text-gray-500 mt-4">
            Start your job search in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserPlus size={34} className="text-blue-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              01. Create Account
            </h3>

            <p className="text-gray-500 leading-7">
              Register on CareerConnect and create your personal profile
              to get started.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={34} className="text-blue-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              02. Find Jobs
            </h3>

            <p className="text-gray-500 leading-7">
              Browse available openings and explore job details to find
              a suitable opportunity.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send size={34} className="text-blue-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              03. Apply for Jobs
            </h3>

            <p className="text-gray-500 leading-7">
              Submit your application and track its status from your
              applicant dashboard.
            </p>
          </div>

        </div>
      </section>

      {/* 5. Final Call to Action Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-5xl mx-auto px-5 text-center">

          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <TrendingUp size={32} className="text-white" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Ready to Take the Next Step?
          </h2>

          <p className="text-blue-100 text-lg leading-8 max-w-2xl mx-auto mb-8">
            Explore new opportunities, connect with employers and take
            the next step toward building your career.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Browse Jobs <ArrowRight size={18} />
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 border border-white text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Join CareerConnect
            </Link>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Home