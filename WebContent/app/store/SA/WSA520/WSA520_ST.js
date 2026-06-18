/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 월/분기별 출고집계
 * 파  일  명 : WSA520
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.06.03
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 월/분기별 출고집계 ViEW
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA520.WSA520_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA520_ST',

  stores: {
    gridStore_01: {
      fields: [
        {
          name: 'TOTAL_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'TOTAL_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'TOTAL_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA520_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStore_02: {
      fields: [
        {
          name: 'TOTAL_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'TOTAL_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'TOTAL_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q1_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q2_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q3_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'Q4_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH1_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH2_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH3_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH4_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH5_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH6_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH7_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH8_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH9_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH10_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH11_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_UPRICE',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'MONTH12_AMT',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA520_02_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStore_03: {
      fields: [
			{
				name: 'TOTAL_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'TOTAL_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'TOTAL_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q1_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q1_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q1_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q2_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q2_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q2_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q3_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q3_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q3_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q4_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q4_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'Q4_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH1_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH1_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH1_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH2_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH2_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH2_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH3_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH3_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH3_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH4_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH4_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH4_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH5_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH5_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH5_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH6_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH6_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH6_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH7_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH7_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH7_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH8_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH8_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH8_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH9_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH9_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH9_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH10_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH10_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH10_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH11_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH11_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH11_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH12_QTY',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH12_UPRICE',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
			{
				name: 'MONTH12_AMT',
				type: 'float',
				convert: function (value) {
					return value > 0 ? parseFloat(value) : null;
				},
			},
		],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA520_03_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 사업장
    cboStorePlantCode: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132', //301
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 수주구분 리스트
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
