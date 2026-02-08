import { RegisterForm } from "@/components/register-form";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
	return (
		<div className="flex h-screen w-full items-center justify-center p-4 bg-muted/40">
			<Card className="mx-auto max-w-sm w-full">
				<CardHeader>
					<CardTitle className="text-2xl">Sign Up</CardTitle>
					<CardDescription>
						Enter your information to create an account and start accepting
						crypto payments.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<RegisterForm />
				</CardContent>
			</Card>
		</div>
	);
}
