file(GLOB UNIT_TEST_SOURCES "*/test_*.cpp")
# bn_test/math_test.cpp is a vector-driven GoogleTest that lives next to its data
# files; it is not matched by the "*/test_*.cpp" glob, so add it explicitly.
add_executable(cbmpc_test_unit ${UNIT_TEST_SOURCES} crypto/bn_test/math_test.cpp)
target_link_libraries(cbmpc_test_unit PRIVATE gtest_main cbmpc cbmpc_test_util)

# math_test.cpp embeds its *.vec / *.txt vectors via `#embed`. List them as
# object dependencies so touching a vector triggers a recompile.
file(GLOB BN_TEST_VECTORS
  "${CMAKE_CURRENT_SOURCE_DIR}/crypto/bn_test/*.vec"
  "${CMAKE_CURRENT_SOURCE_DIR}/crypto/bn_test/*.txt")
set_source_files_properties(crypto/bn_test/math_test.cpp PROPERTIES
  OBJECT_DEPENDS "${BN_TEST_VECTORS}")
set_source_files_properties(api/test_compat_v0_2_2.cpp PROPERTIES
  OBJECT_DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/api/compat_v0_2_2.vectors")

gtest_discover_tests(cbmpc_test_unit PROPERTIES LABELS "unit" WORKING_DIRECTORY "${CMAKE_SOURCE_DIR}")
