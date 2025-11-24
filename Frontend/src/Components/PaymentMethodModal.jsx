import { Modal, Button, TextInput, Select } from "@mantine/core";

export default function PaymentMethodModal({
  opened,
  setOpened,
  setPaymentMethod,
  setAccountEnding,
}) {
  const save = () => {
    setPaymentMethod("Bank Transfer");
    setAccountEnding("4823");
    setOpened(false);
  };

  return (
    <Modal opened={opened} onClose={() => setOpened(false)} title="Edit Payment Method">
      <Select
        label="Payment Method"
        data={["Wire Transfer", "Bank Transfer", "Credit Card"]}
      />
      <TextInput mt="md" label="Account Ending" placeholder="Last 4 digits" />

      <Button fullWidth mt="lg" onClick={save}>Save</Button>
    </Modal>
  );
}
