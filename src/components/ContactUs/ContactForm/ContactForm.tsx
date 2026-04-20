// import CustomButton from "../../CustomButton/CustomButton";
// import arrow from "../../../assets/arrow.svg";

// const ContactForm = () => {
//   return (
//     <div className="p-10 flex items-center flex-col gap-8">
//       <div className="flex w-full gap-8">
//         <div className="flex flex-col w-full items-start ">
//           <label id="enterName">Full Name</label>
//           <input
//             className="border-2 p-2 w-full rounded-lg"
//             type="text"
//             placeholder="Enter Name"
//             id="EnterName"
//             // value={enterName}
//           />
//         </div>
//         <div className="flex flex-col w-full items-start justify-between">
//           <label>Email Address</label>
//           <input
//             className="border-2 p-2 w-full rounded-lg "
//             type="text"
//             placeholder="Enter Email ID"
//           />
//         </div>
//       </div>
//       <div className="flex w-full  gap-8">
//         <div className="flex flex-col w-full items-start justify-between">
//           <label>Mobile Number</label>
//           <input
//             className="border-2 p-2 w-full rounded-lg"
//             type="text"
//             placeholder="Enter Mobil Number"
//           />
//         </div>
//         <div className="flex flex-col w-full items-start justify-between">
//           <label>Subject</label>
//           <input
//             className="border-2 p-2 w-full rounded-lg"
//             type="text"
//             placeholder="Enter Subject"
//           />
//         </div>
//       </div>
//       <div className="flex  flex-col w-full  gap-2">
//         <label>Message</label>
//         <textarea
//           className="border-2 p-3 leading-7 h-40 rounded-lg  "
//           placeholder="Type your message here"
//         />
//       </div>
//       <div className="flex items-center">
//         <CustomButton
//           label="Submit Now"
//           endIcon={arrow}
//           className="bg-[#C9FF53]"
//         />
//       </div>
//     </div>
//   );
// };

// export default ContactForm;

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import CustomButton from "../../CustomButton/CustomButton";
import arrow from "../../../assets/arrow.svg";

// ✅ Schema
const contactSchema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email address"),
  mobile: z.string().regex(/^\d{10}$/, "Enter valid 10-digit mobile number"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message cannot be empty"),
});

type FormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(contactSchema),
    
  });

  const onSubmit = (data: FormData) => {
    console.log("✅ Form Submitted:", data);
    reset({
      name: "",
      email: "",
      mobile: "",
      subject: "",
      message: "",
    }); 
  };

  return (
    <div className="p-10 flex items-center flex-col gap-8">
      <div className="flex w-full gap-8">
        <div className="flex flex-col w-full items-start ">
          <label id="enterName">Full Name</label>
          <input
            {...register("name")}
            className="border-2 p-2 w-full rounded-lg"
            type="text"
            placeholder="Enter Name"
            id="EnterName"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div className="flex flex-col w-full items-start ">
          <label>Email Address</label>
          <input
            {...register("email")}
            className="border-2 p-2 w-full rounded-lg "
            type="text"
            placeholder="Enter Email ID"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="flex w-full  gap-8">
        <div className="flex flex-col w-full items-start ">
          <label>Mobile Number</label>
          <input
            {...register("mobile")}
            className="border-2 p-2 w-full rounded-lg"
            type="text"
            placeholder="Enter Mobil Number"
          />
          {errors.mobile && (
            <p className="text-red-500 text-sm">{errors.mobile.message}</p>
          )}
        </div>

        <div className="flex flex-col w-full items-start ">
          <label>Subject</label>
          <input
            {...register("subject")}
            className="border-2 p-2 w-full rounded-lg"
            type="text"
            placeholder="Enter Subject"
          />
          {errors.subject && (
            <p className="text-red-500 text-sm">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div className="flex  flex-col w-full  gap-2">
        <label>Message</label>
        <textarea
          {...register("message")}
          className="border-2 p-3 leading-7 h-40 rounded-lg"
          placeholder="Type your message here"
        />
        {errors.message && (
          <p className="text-red-500 text-sm">{errors.message.message}</p>
        )}
      </div>

      <div className="flex items-center">
        <CustomButton
          label="Submit Now"
          endIcon={arrow}
          className="bg-[#C9FF53]"
          onClick={handleSubmit(onSubmit)} // ✅ attach submit here (no form tag)
        />
      </div>
    </div>
  );
};

export default ContactForm;
