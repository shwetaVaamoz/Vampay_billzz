import ContactDeatails from "./ContactDeatails/ContactDeatails";

const ContactUs = () => {
  return (
    <div className="p-6 w-full">
      <div className="flex w-full flex-col p-6 items-center justify-between gap-4">
        <div className="p-6 w-full flex items-center justify-between gap-8">
          <ContactDeatails />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
