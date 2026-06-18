package com.report.model.MA.WMA600;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RackBarcodeModel {
	private String	BARCODE;
	private String	WL_CODE;
	private String	WL_NAME;
	private String 	WAREHOUSE_CODE;
	private String 	RACK_ID;
	private String 	PLANT_NAME;
	private String 	MATERIAL_QUALITY_NAME;
}
