import { crc32, deflateRawSync } from 'node:zlib'

const DOS_DATE_1980 = 0x21
const UTF8_NAMES = 0x800
const DEFLATE = 8

export function zipFile(files) {
  const contents = []
  const directory = []
  let offset = 0

  for (const [path, data] of files) {
    const name = Buffer.from(path)
    const body = Buffer.from(data)
    const packed = deflateRawSync(body)
    const shared = Buffer.alloc(26)
    shared.writeUInt16LE(20, 0)
    shared.writeUInt16LE(UTF8_NAMES, 2)
    shared.writeUInt16LE(DEFLATE, 4)
    shared.writeUInt16LE(DOS_DATE_1980, 8)
    shared.writeUInt32LE(crc32(body), 10)
    shared.writeUInt32LE(packed.length, 14)
    shared.writeUInt32LE(body.length, 18)
    shared.writeUInt16LE(name.length, 22)

    contents.push(Buffer.from('PK\x03\x04', 'latin1'), shared, name, packed)

    const location = Buffer.alloc(14)
    location.writeUInt32LE(offset, 10)
    directory.push(
      Buffer.from('PK\x01\x02\x14\x00', 'latin1'),
      shared,
      location,
      name
    )
    offset += 4 + shared.length + name.length + packed.length
  }

  const index = Buffer.concat(directory)
  const end = Buffer.alloc(18)
  end.writeUInt16LE(files.length, 4)
  end.writeUInt16LE(files.length, 6)
  end.writeUInt32LE(index.length, 8)
  end.writeUInt32LE(offset, 12)
  return Buffer.concat([
    ...contents,
    index,
    Buffer.from('PK\x05\x06', 'latin1'),
    end,
  ])
}
