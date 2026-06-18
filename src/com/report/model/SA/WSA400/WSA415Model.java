package com.report.model.SA.WSA400;

import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WSA415Model {
	 
	private String	PACKING_NO;
	private String	PACKING_SEQNO; 
	private String 	MATERIAL_NAME;
	private String 	CUSTOMER_NAME;

	private int 	PACKING_QTY;
	private int 	MAX_PACKING_SEQNO;
	
}
