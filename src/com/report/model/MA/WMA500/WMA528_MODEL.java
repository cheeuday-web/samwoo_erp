package com.report.model.MA.WMA500;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WMA528_MODEL {
	
	private String LOT_NO;
	private String LOT_SEQ;
	private String MATERIAL_NAME;
	private String MATERIAL_SPEC;
	private String SERIAL_NO;
	private double LOT_QTY;

	private String BIGO;
	private String MANUFACTORY;
	private String MANUFACTORY_CUSTOMER_NAME;
	private double IN_BOX_QTY;

	
}
