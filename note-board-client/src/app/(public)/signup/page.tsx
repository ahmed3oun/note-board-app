import { Metadata } from "next";
import SignUpForm from "./signup-form";

export const metadata: Metadata = {
    title: "Sign Up"
};

const SignUp = () => {
    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                        Create an account
                    </h2>
                    <SignUpForm />
                </div>
            </div>
        </>
    )
}

export default SignUp;