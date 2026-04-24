'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SignupFormSchema, SignupFormValues } from "@/app/defenitions";
import api from '@/lib/api';
import { FieldGroup, FieldSet, Field, FieldLabel, FieldDescription } from '@/components/ui/field';
import { AlertCircleIcon } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { useRouter } from 'next/navigation';
import { toast } from "sonner"


const SignUpForm = () => {
    const [error, setError] = useState<string | null>(null);
    const router = useRouter()


    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<SignupFormValues>({
        resolver: zodResolver(SignupFormSchema),
        defaultValues: { email: '', password: '' },
    });

    const onSubmit = async (data: SignupFormValues) => {
        setError(null);
        try {

            const res = await api.post('/api/auth/signup', {
                ...data
            });
            if (res.status === 201) {
                toast.success("Signed Up successfully", { position: "bottom-center" })
                router.replace('/signin')
            }
        } catch (err: any) {
            console.error(err);
            // Firebase error codes
            if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
                setError('Invalid email or password');
            } else if (err.code === 'auth/email-already-in-use') {
                setError('Email already in use. Please log in.');
            } else if (err.code === 'auth/weak-password') {
                setError('Password is too weak. Use at least 6 characters.');
            } else if (err.response) {
                setError('Invalid credentials')
            } else {
                setError('Something went wrong. Please try again.');
            }

            reset({ email: data.email, password: data.password, fullname: data.fullname });
        }
    };
    return (
        <>
            <Card className="w-full max-w-md mx-auto">
                <CardHeader className='flex flex-col items-center justify-center'>
                    <CardTitle>Sign up</CardTitle>
                    <CardDescription>
                        Enter your credentials to register
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4 flex flex-col  items-center justify-center ">
                        <FieldSet className="w-full max-w-xs">
                            <FieldGroup >
                                <Field>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <FieldDescription>
                                        Enter a valid email.
                                    </FieldDescription>
                                    <Input
                                        {...register('email')}
                                        type="email"
                                        autoComplete="email"
                                        placeholder="joe@test.com"
                                        disabled={isSubmitting}
                                    />
                                    {errors?.email && (
                                        <p className="text-sm text-red-500">{errors.email.message}</p>
                                    )}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="fullname">Fulname</FieldLabel>
                                    <FieldDescription>
                                        Enter your fullname must be at least 2 characters long.
                                    </FieldDescription>
                                    <Input
                                        {...register('fullname')}
                                        type="text"
                                        autoComplete="fullname"
                                        placeholder="Joe Hermans"
                                        disabled={isSubmitting}
                                    />
                                    {errors?.fullname && (
                                        <p className="text-sm text-red-500">{errors.fullname.message}</p>
                                    )}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <FieldDescription>
                                        Must be between 6 and 100 characters long.
                                    </FieldDescription>
                                    <Input
                                        {...register('password')}

                                        type="password"
                                        autoComplete={'current-password'}
                                        disabled={isSubmitting}
                                        placeholder="••••••••"
                                    />
                                    {errors?.password && (
                                        <p className="text-sm text-red-500">{errors.password.message}</p>
                                    )}
                                </Field>
                                {
                                    isSubmitting ? (
                                        <Button aria-disabled={true} type="submit" className="my-2 w-full">
                                            <Spinner data-icon="inline-start" />
                                            Submitting...
                                        </Button>
                                    ) : (
                                        <Button aria-disabled={false} type="submit" className="cursor-pointer my-2 w-full">
                                            Sign Up
                                        </Button>
                                    )
                                }
                            </FieldGroup>
                        </FieldSet>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">
                        {
                            error &&
                            (<Alert variant="destructive" className="max-w-md">
                                <AlertCircleIcon />
                                <AlertTitle>Login failed</AlertTitle>
                                <AlertDescription>
                                    {error || 'Invalid credentials'}
                                </AlertDescription>
                            </Alert>)
                        }
                    </CardFooter>
                </form>
            </Card>
        </>
    );
};

export default SignUpForm;