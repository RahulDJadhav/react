export const demoMetadata = [
  {
    id: 'watch',
    // Show this hotspot during these seconds (adjust as needed)
    time: [1, 4],
    // Normalized bbox within the player container (0..1)
    // left: 40%; top: 57%; width: 10%; height: 15%
    bbox: { x: 0.4, y: 0.57, w: 0.14, h: 0.18 },
    label: 'Wrist Watch',
    shopUrl: 'https://www.amazon.com/Garmin-Smartwatch-All-Day-Monitoring-Long-Lasting/dp/B0B5VVNJBF/ref=sr_1_10?crid=1JTW2HD8NR30M&dib=eyJ2IjoiMSJ9.B4DFwXFuZ0eY11MnaU6Y1WWXv-_Ld32CLAtiEqxiAN46CMLgufIzigcZ0yQxMLuuPs3KwlmJPnwZmWQifohy0itBjHLjXON6RDUYbxkRzcUlSesDZeHfH3VmHAKfgxUTDCo_mt_W8NPzYNJbahVxWe2vrUqa6mDPco52gwLnM0CHbMbsevdkbHWuZz46lFaooFyBrlxFjPJFTMx2im7VYhrw1ZRRDcQAuSVTwTF41_A.cam5IZSI17LLQfRpmju4VxzZi13Yg9E2HuFHC9sR0ks&dib_tag=se&keywords=apple%2Bwatch&qid=1773732627&sprefix=apple%2Bwatch%2Caps%2C299&sr=8-10&th=1',
    color: '#ff2d2d',
    shape: 'rect',
    imageUrl: '/watch.png'
  },
  {
    id: 'mobile',
    // Show this hotspot during these seconds (adjust as needed)
    time: [6, 12],
    // Example position for phone (tweak x/y/w/h)
    bbox: { x: 0.35, y: 0.44, w: 0.14, h: 0.18 },
    label: 'Mobile Phone',
    shopUrl: 'https://www.amazon.com/Apple-iPhone-15-128GB-Black/dp/B0CMPMY9ZZ/ref=sr_1_2?crid=1MOFGW311UN9T&dib=eyJ2IjoiMSJ9.vXucH0-beikjRc3G7u_vC3L1BW0T5ndZq7lBrHfnPkfT5fyUCKCx7Cs6KYwegtIf2XcLALDK9FCiIxi5eY3MKqNOATnJvdZDlz1imh-9x7SICGwU7OBKTLsKTyeS0SdQgi9lZhgjEu4_PuTW_YSMJReUpwzF8_od7NmCRfMNmYRXAlh1if4jsfD6JRZX1j-iri82kFFk96nss73nGty_OHIHxp2bEoAsa7g2TsTizLk.MU6TEVa9SwapkykzoVPbYy3ewGPucVdnMtMiNm0ZXIc&dib_tag=se&keywords=iphone%2B15%2Bpro%2Bmax&qid=1773732490&sprefix=iphone%2B%2Caps%2C348&sr=8-2&th=1',
    color: '#ff2d2d',
    shape: 'rect',
    imageUrl: '/mobile.png'
  },
]

// YOLO (COCO) mappings for real-time detection.
// Note: COCO does not have a "watch" class; we approximate watch with "clock" unless you provide a custom YOLO model.
export const yoloProductCatalog = {
  clock: {
    id: 'watch',
    label: 'Wrist Watch',
    shopUrl:
      'https://www.amazon.com/Garmin-Smartwatch-All-Day-Monitoring-Long-Lasting/dp/B0B5VVNJBF/ref=sr_1_10?crid=1JTW2HD8NR30M&dib=eyJ2IjoiMSJ9.B4DFwXFuZ0eY11MnaU6Y1WWXv-_Ld32CLAtiEqxiAN46CMLgufIzigcZ0yQxMLuuPs3KwlmJPnwZmWQifohy0itBjHLjXON6RDUYbxkRzcUlSesDZeHfH3VmHAKfgxUTDCo_mt_W8NPzYNJbahVxWe2vrUqa6mDPco52gwLnM0CHbMbsevdkbHWuZz46lFaooFyBrlxFjPJFTMx2im7VYhrw1ZRRDcQAuSVTwTF41_A.cam5IZSI17LLQfRpmju4VxzZi13Yg9E2HuFHC9sR0ks&dib_tag=se&keywords=apple%2Bwatch&qid=1773732627&sprefix=apple%2Bwatch%2Caps%2C299&sr=8-10&th=1',
    color: '#ff2d2d',
    // imageUrl: '/watch.png',
  },
  'cell phone': {
    id: 'mobile',
    label: 'Mobile Phone',
    shopUrl:
      'https://www.amazon.com/Apple-iPhone-15-128GB-Black/dp/B0CMPMY9ZZ/ref=sr_1_2?crid=1MOFGW311UN9T&dib=eyJ2IjoiMSJ9.vXucH0-beikjRc3G7u_vC3L1BW0T5ndZq7lBrHfnPkfT5fyUCKCx7Cs6KYwegtIf2XcLALDK9FCiIxi5eY3MKqNOATnJvdZDlz1imh-9x7SICGwU7OBKTLsKTyeS0SdQgi9lZhgjEu4_PuTW_YSMJReUpwzF8_od7NmCRfMNmYRXAlh1if4jsfD6JRZX1j-iri82kFFk96nss73nGty_OHIHxp2bEoAsa7g2TsTizLk.MU6TEVa9SwapkykzoVPbYy3ewGPucVdnMtMiNm0ZXIc&dib_tag=se&keywords=iphone%2B15%2Bpro%2Bmax&qid=1773732490&sprefix=iphone%2B%2Caps%2C348&sr=8-2&th=1',
    color: '#ff2d2d',
    // imageUrl: '/mobile.png',
  },
}
