
import { ArrowRight } from 'lucide-react'
import { Protect, useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
    const { user } = useUser();
    const { openSignIn } = useClerk();

    return (
        <>
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center">
                                <i className="fas fa-certificate text-primary text-2xl mr-2"></i>
                                <span className="text-xl font-bold text-gray-900">CertPrep</span>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <a href="#" className="border-primary text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    Dashboard
                                </a>
                                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    Certifications
                                </a>
                                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    Pricing
                                </a>
                            </div>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:items-center">
                            { user ?(
                                <div>
                                    <h1 className='text-sm font-medium'>{user?.fullName ?? user?.username ?? "Guest"}</h1>
                                    <p className='text-xs text-gray-500'>
                                        <Protect plan='premium' fallback='Free '>Premium </Protect>
                                        Plan
                                    </p>
                                </div>
                            ) : null}

                            <div className="ml-3 relative">
                                <div>
                                    <span className="sr-only">Open user menu</span>
                                    {
                                        user ? <UserButton /> :
                                            (
                                                <button onClick={openSignIn} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-[#5044E5] text-white px-10 py-2.5'>
                                                    Get started <ArrowRight className='w-4 h-4' />
                                                </button>
                                            )
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="-mr-2 flex items-center sm:hidden">
                            <button type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                                <span className="sr-only">Open main menu</span>
                                <i className="fas fa-bars"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>


            <div className="bg-primary">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Certification Dashboard</h1>
                            <p className="mt-2 text-indigo-100">Track your progress and prepare for your next certification exam</p>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <div className="bg-white rounded-lg shadow p-4">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-indigo-100 rounded-full p-3">
                                        <i className="fas fa-trophy text-primary text-xl"></i>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-sm font-medium text-gray-500">Certifications in progress</h3>
                                        <p className="text-lg font-semibold text-gray-900">3</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar