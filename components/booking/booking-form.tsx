"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Checkbox, ConfigProvider, DatePicker, Form, Input, Radio, type FormProps } from "antd";
import viVN from "antd/locale/vi_VN";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { categories } from "@/data/categories";
import { antdTheme } from "@/lib/antd-theme";
import { isVietnamMobile, todayInVietnam, UNSURE, type BookingValues } from "@/lib/booking";
import { findCategory } from "@/lib/catalog";
import { vn } from "@/lib/text";
import { BookingSummary } from "./booking-summary";

type FormValues = Omit<BookingValues, "date"> & { date?: { format: (f: string) => string } | null };

const typeOptions = [...categories.map((c) => c.name as string), UNSURE];
const required = (message: string) => [{ required: true, whitespace: true, message }];

export function BookingForm() {
  const preset = findCategory(useSearchParams().get("loai"))?.name;
  return (
    <AntdRegistry>
      <ConfigProvider theme={antdTheme} locale={viVN}>
        <BookingFields key={preset ?? "trong"} preset={preset} />
      </ConfigProvider>
    </AntdRegistry>
  );
}

function BookingFields({ preset }: { preset?: string }) {
  const [form] = Form.useForm<FormValues>();
  const [result, setResult] = useState<BookingValues | null>(null);

  // Rời trang thì đóng bản tóm tắt, tránh hiện lại yêu cầu cũ khi quay về
  useLayoutEffect(() => () => setResult(null), []);

  const onFinish: FormProps<FormValues>["onFinish"] = (values) => {
    setResult({ ...values, date: values.date?.format("DD/MM/YYYY") });
  };

  return (
    <>
      {result && <BookingSummary values={result} onEdit={() => setResult(null)} />}
      <div hidden={result !== null}>
        <Form
          form={form}
          layout="vertical"
          requiredMark={(label, { required: need }) => (
            <span className="font-medium">
              {label}
              {need ? <span className="text-wine"> *</span> : <> <span className="font-normal whitespace-nowrap text-muted">(không bắt buộc)</span></>}
            </span>
          )}
          initialValues={{ types: preset ? [preset] : [] }}
          onFinish={onFinish}
          scrollToFirstError={{ behavior: "smooth", block: "center", focus: true }}
        >
          <h2 className="mb-5 text-xl font-semibold lg:text-2xl">{vn("Thông tin của bạn")}</h2>
          <div className="grid md:grid-cols-2 md:gap-x-6">
            <Form.Item name="name" label="Họ tên" rules={required("Bạn cho biết họ tên nhé")}>
              <Input autoComplete="name" />
            </Form.Item>
            <Form.Item
              name="phone"
              label="SĐT / Zalo"
              validateTrigger="onBlur"
              rules={[
                ...required("Bạn cho biết số điện thoại nhé"),
                {
                  validator: (_, v?: string) =>
                    !v?.trim() || isVietnamMobile(v)
                      ? Promise.resolve()
                      : Promise.reject(new Error("Số chưa đúng, ví dụ 0912 345 678")),
                },
              ]}
            >
              <Input type="tel" inputMode="tel" autoComplete="tel" />
            </Form.Item>
          </div>
          <Form.Item name="address" label="Địa chỉ cần đo" rules={required("Bạn cho biết địa chỉ cần đo nhé")}>
            <Input autoComplete="street-address" placeholder="Số nhà, đường, quận, Hà Nội" />
          </Form.Item>
          <h2 className="mt-2 mb-5 border-t pt-7 text-xl font-semibold lg:text-2xl">{vn("Về bộ rèm bạn cần")}</h2>
          <Form.Item name="need" label="Nhu cầu">
            <Radio.Group options={["Nhà mới", "Thay rèm cũ"]} className="choices" />
          </Form.Item>
          <Form.Item name="types" label="Loại rèm quan tâm">
            <Checkbox.Group options={typeOptions} className="choices" />
          </Form.Item>
          <div className="grid md:grid-cols-2 md:gap-x-6">
            <Form.Item name="date" label="Ngày mong muốn">
              <DatePicker
                format="DD/MM/YYYY"
                placeholder="Chọn ngày"
                inputReadOnly
                showNow={false}
                className="w-full"
                disabledDate={(d) => d.format("YYYY-MM-DD") < todayInVietnam()}
              />
            </Form.Item>
            {/* TẠM Q4: chưa có giờ làm việc nên chỉ chọn buổi */}
            <Form.Item name="session" label="Buổi">
              <Radio.Group options={["Sáng", "Chiều"]} className="choices min-h-12" />
            </Form.Item>
          </div>
          <Form.Item name="note" label="Ghi chú">
            <Input.TextArea rows={3} />
          </Form.Item>
          <button type="submit" className="btn btn-wine max-sm:w-full">Gửi yêu cầu đặt lịch</button>
        </Form>
      </div>
    </>
  );
}
