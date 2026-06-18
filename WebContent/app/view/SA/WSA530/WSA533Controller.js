/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 매출/수금현황(매출원장)
 * 파  일  명 : WSA533Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 매출/수금현황(매출원장) WSA533Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA533Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA533',

	init: function () {
		this.control(
			{
				'WSA533': {

				}
			}
		);

	},

	onKeyUp_Search: function (field, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onView: function () {
		var me = this;

		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				CUSTOMER: (me.getView().down('#WSA533_VW_tf_Customer').getValue() ? me.getView().down('#WSA533_VW_tf_Customer').getValue() : ''),
				SEARCH_DATE_FROM: Ext.util.Format.date(me.getView().down('#WSA533_VW_dtFromdate').getValue(), 'Ymd'),
				SEARCH_DATE_TO: Ext.util.Format.date(me.getView().down('#WSA533_VW_dtTodate').getValue(), 'Ymd'),
				BIGO: (me.getView().down('#WSA533_VW_tf_BIGO').getValue() ? me.getView().down('#WSA533_VW_tf_BIGO').getValue() : ''),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

				}
			}
		});

	},

	onExcel: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '수금현황 리스트',
				fileName: '수금현황 리스트.xlsx',
				includeSummary: true
			});
		}
	}

});