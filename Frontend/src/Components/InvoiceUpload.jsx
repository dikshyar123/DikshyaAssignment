import { Dropzone } from "@mantine/dropzone";

export default function InvoiceUpload({ files, setFiles }) {
  return (
    <Dropzone
      onDrop={(uploaded) => setFiles(uploaded)}
      maxSize={5 * 1024 ** 2}
      accept={["application/pdf", "image/png", "image/jpeg"]}
      mt="lg"
    >
      {() =>
        files.length === 0 ? (
          <p>Drag & drop invoices here, or click to upload</p>
        ) : (
          files.map((f) => <p key={f.name}>{f.name}</p>)
        )
      }
    </Dropzone>
  );
}
