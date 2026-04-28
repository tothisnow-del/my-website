// 변수 선언
const cl = console.log;
// 정보 수집 jQ
let DATE = $("datecs").val();
let NAME = $("PCV1").val();
let CONGREGATION = $("PCV2").val();
let NUMBER = $("PCV3").val();
const PREND = $("PRGOGO").val();
// 가져올 데이터 정보 - 기본 정보

// 정상 작동 여부 확인
cl("정상 작동1");

// 회중봉사 라디오 버튼
$(document).ready(function () {
  // 1. 라디오 버튼의 상태가 바뀔 때 실행
  $('input[name="HSgroup"]').change(function () {
    // 2. 일단 이 그룹의 모든 input(#Hv, #Hx)에서 'on' 클래스를 제거
    $('input[name="HSgroup"]').removeClass("on");

    // 3. 현재 체크된(:checked) 버튼에만 'on' 클래스 추가
    $(this).filter(":checked").addClass("on");

    // 확인용 콘솔
    console.log("현재 'on' 클래스가 붙은 ID: " + $(".on").attr("id"));
  });

  // 4. 초기 실행: 이미 체크되어 있는 요소에 'on' 부여
  $('input[name="HSgroup"]:checked').addClass("on");
});

// 설문 내용 미참여시 설문 X
$(document).ready(function () {
  // 1. 초기 상태 결정 (이 부분이 중요!)
  if ($("#Hv").is(":checked")) {
    $("#TXTreturn1").show(); // 참여면 그냥 보여준다
  } else {
    $(".parent-B").hide(); // 아니면 애초에 숨겨둔다 (접어둔다)
  }

  // 2. 라디오 버튼 클릭 시
  $(document).ready(function () {
    // 공통 슬라이드 함수 정의
    function checkHvStatus() {
      if ($("#Hv").is(":checked")) {
        // #Hv가 체크되면 아래로 슥 밀어내며 나타남
        $("#TXTreturn1").stop().slideDown(400);
      } else {
        // 체크가 해제되면 위로 슥 말아 올리며 숨김
        $("#TXTreturn1").stop().slideUp(400);
      }
    }

    // 1. 초기 실행: 초반에는 hide 상태 유지 (단, 혹시라도 체크되어 있다면 보여줌)
    if ($("#Hv").is(":checked")) {
      $("#TXTreturn1").show();
    } else {
      $("#TXTreturn1").hide();
    }

    // 2. 라디오 버튼 그룹의 상태가 변경될 때마다 실행
    $('input[name="HSgroup"]').change(function () {
      checkHvStatus();
    });
  });
});
// 설문 내용 미참여서 0값 기재
$(document).ready(function () {
  // 공통 함수: ID 4, 5, 6, 7의 입력란 제어
  function handleInputs() {
    const targetInputs = $("#PCV4, #PCV5, #PCV6, #PCV7");

    if ($("#Hx").is(":checked")) {
      // 1. 미참여(#Hx) 체크 시: 모든 값을 "0"으로 채움
      targetInputs.val("0");
      // 선택 사항: 수정 못하게 막고 싶다면 아래 줄 주석 해제
      // targetInputs.prop('readonly', true);
    } else if ($("#Hv").is(":checked")) {
      // 2. 참여(#Hv) 체크 시
      // 선택 사항: readonly를 풀고 싶다면 아래 줄 주석 해제
      // targetInputs.prop('readonly', false);

      // 중요: 값이 정확히 "0"일 때만 비워줌 (사용자가 이미 적은 내용은 보존)
      targetInputs.each(function () {
        if ($(this).val() === "0") {
          $(this).val("");
        }
      });
    }
  }

  // 1. 초기 실행 (페이지 로드 시 상태 확인)
  handleInputs();

  // 2. 라디오 버튼 클릭 시 실행
  $('input[name="HSgroup"]').on("change", function () {
    handleInputs();

    // 이전에 만들었던 슬라이드 기능도 여기에 함께 두면 좋습니다
    if ($("#Hv").is(":checked")) {
      $("#TXTreturn1").stop().slideDown(400);
    } else {
      $("#TXTreturn1").stop().slideUp(400);
    }
  });
});

// ----------------------------------
// 순회구
// 순회구 봉사 라디오 버튼
$(document).ready(function () {
  $('input[name="CSgroup"]:checked').addClass("on");
  // 1. 라디오 버튼의 상태가 바뀔 때 실행
  $('input[name="CSgroup"]').change(function () {
    // 2. 일단 이 그룹의 모든 input(#Hv, #Hx)에서 'on' 클래스를 제거
    $('input[name="CSgroup"]').removeClass("on");

    // 3. 현재 체크된(:checked) 버튼에만 'on' 클래스 추가
    $(this).filter(":checked").addClass("on");

    // 확인용 콘솔
    console.log("현재 'on' 클래스가 붙은 ID: " + $(".on").attr("id"));
  });
});
// 설문 내용 미참여시 설문 X
$(document).ready(function () {
  // 1. 초기 상태 결정 (이 부분이 중요!)
  if ($("#Hcv").is(":checked")) {
    $("#TXTreturn2").show(); // 참여면 그냥 보여준다
  } else {
    $("#TXTreturn2").hide(); // 아니면 애초에 숨겨둔다 (접어둔다)
  }

  // 2. 라디오 버튼 클릭 시
  $(document).ready(function () {
    // 공통 슬라이드 함수 정의
    function checkHvStatus() {
      if ($("#Hcv").is(":checked")) {
        // #Hv가 체크되면 아래로 슥 밀어내며 나타남
        $("#TXTreturn2").stop().slideDown(400);
      } else {
        // 체크가 해제되면 위로 슥 말아 올리며 숨김
        $("#TXTreturn2").stop().slideUp(400);
      }
    }

    // 1. 초기 실행: 초반에는 hide 상태 유지 (단, 혹시라도 체크되어 있다면 보여줌)
    if ($("#Hcv").is(":checked")) {
      $("#TXTreturn2").show();
    } else {
      $("#TXTreturn2").hide();
    }

    // 2. 라디오 버튼 그룹의 상태가 변경될 때마다 실행
    $('input[name="CSgroup"]').change(function () {
      checkHvStatus();
    });
  });
});
// 설문 내용 미참여서 0값 기재
$(document).ready(function () {
  // 공통 함수: ID 4, 5, 6, 7의 입력란 제어
  function handleInputs() {
    const targetInputs = $("#PCV8, #PCV9, #PCV10, #PCV11");

    if ($("#Hcx").is(":checked")) {
      // 1. 미참여(#Hx) 체크 시: 모든 값을 "0"으로 채움
      targetInputs.val("0");
      // 선택 사항: 수정 못하게 막고 싶다면 아래 줄 주석 해제
      // targetInputs.prop('readonly', true);
    } else if ($("#Hcv").is(":checked")) {
      // 2. 참여(#Hv) 체크 시
      // 선택 사항: readonly를 풀고 싶다면 아래 줄 주석 해제
      // targetInputs.prop('readonly', false);

      // 중요: 값이 정확히 "0"일 때만 비워줌 (사용자가 이미 적은 내용은 보존)
      targetInputs.each(function () {
        if ($(this).val() === "0") {
          $(this).val("");
        }
      });
    }
  }

  // 1. 초기 실행 (페이지 로드 시 상태 확인)
  handleInputs();

  // 2. 라디오 버튼 클릭 시 실행
  $('input[name="CSgroup"]').on("change", function () {
    handleInputs();

    // 이전에 만들었던 슬라이드 기능도 여기에 함께 두면 좋습니다
    if ($("#Hcv").is(":checked")) {
      $("#TXTreturn2").stop().slideDown(400);
    } else {
      $("#TXTreturn2").stop().slideUp(400);
    }
  });
});
// //////
// 봉사 유형
// 봉사 유형 토글 정리 on부여 해제
$(document).ready(function () {
  // 공통 함수: 체크 상태에 따라 클래스 동기화
  function syncOnClass(element) {
    if ($(element).is(":checked")) {
      $(element).addClass("on");
    } else {
      $(element).removeClass("on");
    }
  }

  // 1. 초기 실행: .toggle-group 하위의 체크박스만 클래스 부여
  $('.toggle-group input[id^="chk"]').each(function () {
    syncOnClass(this);
  });

  // 2. .toggle-group 내의 체크박스 상태 변경 시 실행
  // 위임(Delegation) 방식을 쓰면 나중에 동적으로 추가되는 버튼에도 대응 가능합니다.
  $('.toggle-group').on('change', 'input[id^="chk"]', function () {
    syncOnClass(this);
    
    // 확인용 콘솔
    console.log("그룹 내 클릭된 ID: " + $(this).attr("id") + " / 상태: " + this.checked);
  });
});

// 경험담 유형
$(document).ready(function () {
  // 체크 상태와 on 클래스 동기화 함수
  function syncToggle(el) {
    if ($(el).is(":checked")) {
      $(el).addClass("on");
    } else {
      $(el).removeClass("on");
    }
  }

  // 1. 초기 실행 (페이지 로드 시 체크된 항목 처리)
  $('.toggle-group.vertical-layout input[id^="chk"]').each(function () {
    syncToggle(this);
  });

  // 2. 상태 변경 시 실행
  $('.toggle-group.vertical-layout').on('change', 'input[id^="chk"]', function () {
    syncToggle(this);
    
    // 확인용 콘솔
    console.log("선택된 ID: " + $(this).attr("id") + " / 상태: " + this.checked);
  });
});

// 경험담 내용 -----------
$(document).ready(function() {
    // 경험담 입력창의 높이를 자동으로 조절
    $('#newExperience').on('input', function() {
        // 1. 일단 높이를 초기화 (줄어들 때를 대비)
        $(this).css('height', 'auto');
        
        // 2. 현재 내용의 높이(scrollHeight)만큼 박스 높이를 설정
        // padding 등이 포함된 높이를 계산하기 위해 정확히 적용합니다.
        $(this).css('height', this.scrollHeight + 'px');
    });
});